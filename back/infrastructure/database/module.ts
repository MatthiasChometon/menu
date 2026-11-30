import { Global, Inject, Module, OnModuleDestroy } from '@nestjs/common';
import { BackgroundTasks } from '../background/service';
import { clientProvider, databaseProvider } from './providers';
import { DATABASE, DATABASE_CLIENT, type DatabaseClient } from './token';

@Global()
@Module({
  providers: [clientProvider, databaseProvider],
  exports: [DATABASE],
})
export class DatabaseInfrastructureModule implements OnModuleDestroy {
  constructor(
    @Inject(DATABASE_CLIENT) private readonly client: DatabaseClient,
    private readonly background: BackgroundTasks,
  ) {}

  async onModuleDestroy(): Promise<void> {
    // Work still in flight (a mail, a push) reads the database: let it finish.
    await this.background.settled();
    await this.client.end();
  }
}
