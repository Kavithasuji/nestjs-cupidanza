import { IsEmail, IsNotEmpty } from 'class-validator';

export class SendOtpDto {
  otp(email: string, otp: any) {
    throw new Error('Method not implemented.');
  }
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
