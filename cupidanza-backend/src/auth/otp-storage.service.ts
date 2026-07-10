import { Injectable } from '@nestjs/common';

@Injectable()
export class OtpStorageService {
  private otpStore: Map<string, { otp: string; expiresAt: number }> = new Map();
  private readonly OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

  setOtp(email: string, otp: string): void {
    const expiresAt = Date.now() + this.OTP_EXPIRY_MS;
    this.otpStore.set(email, { otp, expiresAt });
  }

  getOtp(email: string): string | null {
    const record = this.otpStore.get(email);
    if (!record) {
      return null;
    }

    if (Date.now() > record.expiresAt) {
      this.otpStore.delete(email);
      return null;
    }

    return record.otp;
  }

  verifyOtp(email: string, otp: string): boolean {
    const storedOtp = this.getOtp(email);
    if (!storedOtp) {
      return false;
    }

    if (storedOtp === otp) {
      this.otpStore.delete(email);
      return true;
    }

    return false;
  }

  clearOtp(email: string): void {
    this.otpStore.delete(email);
  }

  cleanupExpiredOtps(): void {
    const now = Date.now();
    for (const [email, record] of this.otpStore.entries()) {
      if (now > record.expiresAt) {
        this.otpStore.delete(email);
      }
    }
  }
}
