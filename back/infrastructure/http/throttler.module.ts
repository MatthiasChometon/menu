import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import { clientAddress } from './client-address';
import { THROTTLE } from './constants';
import { GqlAwareThrottlerGuard } from './throttler.guard';

@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        throttlers: [{ ttl: THROTTLE.defaultTtlMs, limit: THROTTLE.defaultLimit }],
        // The contract suite hammers sign-in on purpose; only the test that
        // checks the limiter leaves it armed.
        skipIf: (): boolean => config.get<string>('THROTTLE_SKIP') === 'true',
        getTracker: (request): string => clientAddress(request),
      }),
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: GqlAwareThrottlerGuard }],
})
export class ThrottlerInfrastructureModule {}
