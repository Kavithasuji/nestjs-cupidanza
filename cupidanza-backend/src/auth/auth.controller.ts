import { Controller, Post, Body, HttpCode, HttpStatus, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterOrganizerDto } from './dto/register-organizer.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { SendOtpDto } from './dto/send-otp.dto';

@Controller('auth/organizer')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.OK)
  async register(@Body(ValidationPipe) dto: RegisterOrganizerDto) {
    return this.authService.registerOrganizer(dto);
  }

  @Post('verify-email')
  @HttpCode(HttpStatus.OK)
  async verifyEmail(@Body(ValidationPipe) dto: VerifyEmailDto) {
    return this.authService.verifyEmail(dto);
  }

  @Post('send-email-otp')
  @HttpCode(HttpStatus.OK)
  async sendEmailOtp(@Body(ValidationPipe) dto: SendOtpDto) {
    return this.authService.sendEmailOtp(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body(ValidationPipe)
    body: { email: string; password: string },
  ) {
    return this.authService.login(body.email, body.password);
  }
}
