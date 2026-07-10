import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    // Configure email transporter
    // In production, use environment variables for SMTP configuration
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: false,
      auth: {
        user: process.env.SMTP_USER ,
        pass: process.env.SMTP_PASS ,
      },
    });
  }

  async sendOtpEmail(email: string, otp: string): Promise<void> {
    const mailOptions = {
      from: process.env.SMTP_FROM ,
      to: email,
      subject: 'Verify Your Email - Cupidanza',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #E11D48;">Email Verification</h2>
          <p>Your verification code is:</p>
          <div style="background: #f5f5f5; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p>This code will expire in 10 minutes.</p>
          <p>If you didn't request this code, please ignore this email.</p>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            © 2024 Cupidanza. All rights reserved.
          </p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      if (process.env.NODE_ENV !== 'production') {
        console.log('====================================');
        console.log(`Email sent to ${email}`);
        console.log(` OTP: ${otp}`);
        console.log('====================================');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      console.log('====================================');
      console.log(`📧 DEVELOPMENT MODE - OTP for ${email}: ${otp}`);
      console.log('====================================');
      if (process.env.NODE_ENV === 'production') {
        throw new Error('Failed to send email');
      }
    }
  }
}
