import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendPasswordResetEmail(email: string, resetUrl: string) {
    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Password Reset Request - ProxiDeals',
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; }
                .container { background: #f9f9f9; padding: 30px; border-radius: 10px; }
                .button { display: inline-block; padding: 12px 30px; background: #4CAF50; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
                .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 10px; margin-top: 20px; }
              </style>
            </head>
            <body>
              <div class="container">
                <h1 style="color: #4CAF50; text-align: center;">Password Reset</h1>
                <p>Hello,</p>
                <p>Click the button below to reset your password:</p>
                <div style="text-align: center;">
                  <a href="${resetUrl}" class="button">Reset Password</a>
                </div>
                <p>Or copy this link: <br><a href="${resetUrl}">${resetUrl}</a></p>
                <div class="warning">
                  <strong>Important:</strong> This link expires in 1 hour.
                </div>
                <p>If you didn't request this, ignore this email.</p>
                <hr>
                <p style="text-align: center; color: #666; font-size: 12px;">&copy; 2026 ProxiDeals</p>
              </div>
            </body>
          </html>
        `,
      });
      console.log(`Password reset email sent to ${email}`);
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }

  async sendPasswordChangedEmail(email: string) {
    await this.mailerService.sendMail({
      to: email,
      subject: 'Password Changed - ProxiDeals',
      html: `
        <div style="font-family: Arial; padding: 20px; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4CAF50;">Password Changed Successfully</h2>
          <p>Your password has been changed.</p>
          <p>If you didn't make this change, contact us immediately.</p>
          <hr>
          <p style="font-size: 12px; color: #666;">&copy; 2026 ProxiDeals</p>
        </div>
      `,
    });
  }
}