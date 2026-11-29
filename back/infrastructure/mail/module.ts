import { Global, Module } from '@nestjs/common';
import { transportProvider } from './provider';
import { MailService } from './service';

@Global()
@Module({
  providers: [transportProvider, MailService],
  exports: [MailService],
})
export class MailInfrastructureModule {}
