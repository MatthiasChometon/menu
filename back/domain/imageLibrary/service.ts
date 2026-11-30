import { rm, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Kind } from './kind.type';
import { recordInManifest } from './manifest';
import { convertToWebp, photoFileName } from './photo';

@Injectable()
export class ImageLibraryService {
  // Two uploads landing together would each read the manifest, add their own
  // entry and write it back — and the second would erase the first. Serialising
  // the read-modify-write is what stops a photograph arriving and vanishing.
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private readonly config: ConfigService) {}

  private get root(): string {
    return this.config.getOrThrow<string>('IMAGES_ROOT');
  }

  /** Converts whatever arrived into the site's own format, files it under a name
   *  carrying a hash of the result, and records it. Returns the filename. */
  async store(kind: Kind, id: string, incoming: Buffer): Promise<string> {
    const photo = await convertToWebp(incoming);
    const name = photoFileName(id, photo);
    const filePath = join(this.root, kind, name);
    // A file already here may be the one the manifest serves (the same photograph
    // sent again): a failed record must not take it away.
    const alreadyThere = await stat(filePath).then(
      (): boolean => true,
      (): boolean => false,
    );
    await writeFile(filePath, photo);

    let replaced: string | undefined;
    try {
      replaced = await this.record(kind, id, name);
    } catch (error: unknown) {
      // Not in the manifest, so nothing would ever serve or clean it up.
      if (!alreadyThere) await rm(filePath, { force: true });
      throw error;
    }
    // The photograph this one replaces is no longer listed: leaving it would
    // fill the disk with files nothing points at.
    if (replaced !== undefined && replaced !== name) {
      await rm(join(this.root, kind, replaced), { force: true });
    }

    return name;
  }

  private record(kind: Kind, id: string, name: string): Promise<string | undefined> {
    const next = this.queue.then((): Promise<string | undefined> =>
      recordInManifest(this.root, kind, id, name),
    );

    // The queue must survive a failure, or one bad upload jams every later one.
    this.queue = next.catch((): void => undefined);
    return next;
  }
}
