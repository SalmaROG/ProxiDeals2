import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from './mail.service';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: 'aitlahcensanaa85@gmail.com', 
          pass: 'uwsh pbcj jtlb zvar',     
        },
      },
      defaults: {
        from: '"ProxiDeals" <noreply@proxideals.com>',
      },
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}