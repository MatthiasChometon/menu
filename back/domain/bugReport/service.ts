import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BackgroundTasks } from '../../infrastructure/background/service';
import { MailService } from '../../infrastructure/mail/service';
import { User } from '../user/model';
import { Admins } from '../auth/admin/admins.service';
import { bugReportEmail } from './emails';
import { DURATION_MS, NOTICE_CAPS } from './constants';
import type { ReportBugInput } from './input/report-bug.input';
import { BugReportRepository } from './repository';
import type { BugReportRecord } from './type';

@Injectable()
export class BugReportService {
  private readonly logger = new Logger(BugReportService.name);

  constructor(
    private readonly reports: BugReportRepository,
    private readonly admins: Admins,
    private readonly mail: MailService,
    private readonly config: ConfigService,
    private readonly background: BackgroundTasks,
  ) {}

  private get ceiling(): number {
    const configured = Number(this.config.get<string>('BUG_NOTICES_PER_HOUR'));

    return Number.isFinite(configured) && configured > 0 ? configured : NOTICE_CAPS.perHourInTotal;
  }

  async report(reporter: User, input: ReportBugInput): Promise<BugReportRecord> {
    // No check for a blocked account here any more: the guard every
    // authenticated call passes through refuses one outright, so this code is
    // never reached by somebody who was shut out.
    const record = await this.reports.create(
      reporter.id,
      input.severity,
      input.message,
      input.context,
    );

    // Saved first, announced after, and in the background: a failure to announce
    // does not undo the report, and a slow mail server does not hold the reader
    // waiting. Somebody took the trouble to describe a problem; losing it
    // because a mail server was down would be the worse of the two failures.
    //
    // Whether to announce is decided here, before the next report can change the
    // counts; only the sending itself leaves the request.
    const filedToday = await this.filedTodayIfAnnounced(record, reporter);
    if (filedToday !== undefined) {
      this.background.run(
        `Signalement ${record.id} enregistré mais non annoncé`,
        (): Promise<void> => this.announce(record, reporter, filedToday),
      );
    }

    return record;
  }

  /** How many this account filed in 24 h, or undefined when the notice stays quiet. */
  private async filedTodayIfAnnounced(
    record: BugReportRecord,
    reporter: User,
  ): Promise<number | undefined> {
    try {
      return await this.countIfWithinCaps(record, reporter);
    } catch (error: unknown) {
      // The report is saved: not being able to count must not take it back.
      this.logger.error(`Signalement ${record.id} enregistré mais non compté`, error);
      return undefined;
    }
  }

  private async countIfWithinCaps(
    record: BugReportRecord,
    reporter: User,
  ): Promise<number | undefined> {
    const now = Date.now();
    const filedToday = await this.reports.countSince(reporter.id, new Date(now - DURATION_MS.day));
    const filedThisHour = await this.reports.countSince(
      reporter.id,
      new Date(now - DURATION_MS.hour),
    );

    // Counted including the one just filed, so the fourth of an hour is the
    // first to go unannounced. The report itself is already safe.
    if (filedThisHour > NOTICE_CAPS.perHour || filedToday > NOTICE_CAPS.perDay) {
      this.logger.warn(
        `Signalement ${record.id} enregistré sans notification : ${filedToday} en 24 h pour ${reporter.email}`,
      );
      return undefined;
    }

    const filedByEverybody = await this.reports.countAllSince(new Date(now - DURATION_MS.hour));
    if (filedByEverybody > this.ceiling) {
      this.logger.warn(
        `Signalement ${record.id} enregistré sans notification : ${filedByEverybody} signalements dans l'heure, tous comptes confondus`,
      );
      return undefined;
    }

    return filedToday;
  }

  private async announce(
    record: BugReportRecord,
    reporter: User,
    filedToday: number,
  ): Promise<void> {
    for (const admin of this.admins.recipients) {
      try {
        await this.mail.send(
          bugReportEmail(
            admin,
            record.severity,
            record.message,
            record.context,
            reporter.email,
            filedToday,
          ),
        );
      } catch (error) {
        // Logged rather than thrown: the reader has done their part, and their
        // report is already safe in the database.
        this.logger.error(`Signalement ${record.id} enregistré mais non annoncé`, error);
      }
    }
  }
}
