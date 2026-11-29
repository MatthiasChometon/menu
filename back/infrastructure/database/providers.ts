import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { DATABASE, DATABASE_CLIENT, type Database, type DatabaseClient } from './token';

export const clientProvider: Provider = {
  provide: DATABASE_CLIENT,
  useFactory: (config: ConfigService): DatabaseClient =>
    postgres(config.getOrThrow<string>('DATABASE_URL')),
  inject: [ConfigService],
};

// Handed out without a schema: every slice owns its own table and imports it
// directly, which keeps infrastructure unaware of the domain.
export const databaseProvider: Provider = {
  provide: DATABASE,
  useFactory: (client: DatabaseClient): Database => drizzle({ client }),
  inject: [DATABASE_CLIENT],
};
