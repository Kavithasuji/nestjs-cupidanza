import { Injectable, ConflictException, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OtpStorageService } from './otp-storage.service';
import { EmailService } from './email.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterOrganizerDto } from './dto/register-organizer.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { SendOtpDto } from './dto/send-otp.dto';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private otpStorage: OtpStorageService,
    private emailService: EmailService,
    private jwtService: JwtService,
  ) {}

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async registerOrganizer(dto: RegisterOrganizerDto) {
    // Validate password confirmation
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    // Validate terms acceptance
    if (!dto.termsAccepted) {
      throw new BadRequestException('Terms and conditions must be accepted');
    }

    // Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // Generate OTP
    const otp = this.generateOtp();

    // Store OTP in memory
    this.otpStorage.setOtp(dto.email, otp);

    // Send OTP email
    await this.emailService.sendOtpEmail(dto.email, otp);

    return {
      success: true,
      message: 'OTP sent successfully',
    };
  }

  async verifyEmail(dto: VerifyEmailDto) {
    // Validate password confirmation
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    // Validate terms acceptance
    if (!dto.termsAccepted) {
      throw new BadRequestException('Terms and conditions must be accepted');
    }

    // Verify OTP
    const isOtpValid = this.otpStorage.verifyOtp(dto.email, dto.otp);

    if (!isOtpValid) {
      throw new BadRequestException('Invalid OTP');
    }

    // Check if email already exists (double check)
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Create user with ORGANIZER role
    const user = await this.prisma.user.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        companyName: dto.companyName,
        email: dto.email,
        password: hashedPassword,
        professionalType: dto.professionalType,
        emailVerified: true,
        roles: {
          create: {
            role: {
              connectOrCreate: {
                where: { name: 'ORGANIZER' },
                create: { name: 'ORGANIZER' },
              },
            },
          },
        },
      },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    // Generate JWT token
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles.map((ur) => ur.role.name),
    };

    const token = this.jwtService.sign(payload);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return {
      success: true,
      message: 'Registration completed successfully',
      token,
      user: userWithoutPassword,
    };
  }

  async sendEmailOtp(dto: SendOtpDto) {
    // Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // Generate OTP
    const otp = this.generateOtp();

    // Store OTP in memory
    this.otpStorage.setOtp(dto.email, otp);

    // Send OTP email
    await this.emailService.sendOtpEmail(dto.email, otp);

    return {
      success: true,
      message: 'OTP sent successfully',
    };
  }

  async 
  verifyEmailOtp(dto: SendOtpDto) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles.map((ur) => ur.role.name),
    };

    const token = this.jwtService.sign(payload);

    const { password: _, ...userWithoutPassword } = user;

    return {
      success: true,
      message: 'Login successful',
      token,
      user: userWithoutPassword,
    };
  }
}
