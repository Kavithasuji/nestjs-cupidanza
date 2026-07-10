import { apiClient } from '../api/axios';
import { toast } from 'react-hot-toast';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  BusinessProfileRequest,
  BusinessProfileResponse,
} from '../types/auth';

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>(
        '/auth/organizer/login',
        credentials
      );
   if (response.success && response.token) {
  localStorage.setItem('organizer_token', response.token);
  localStorage.setItem('organizer_user', JSON.stringify(response.user));
}
      
      return response;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
      throw error;
    }
  }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    try {
      const response = await apiClient.post<RegisterResponse>(
        '/auth/organizer/register',
        data
      );
      
      toast.success('Registration successful! Please verify your email.');
      return response;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
      throw error;
    }
  }

  async sendEmailOtp(email: string): Promise<any> {
    try {
      const response = await apiClient.post(
        '/auth/organizer/send-email-otp',
        { email }
      );
      
      toast.success('OTP sent to your email!');
      return response;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to send OTP. Please try again.';
      toast.error(message);
      throw error;
    }
  }

  // async verifyEmailOtp(data: VerifyOtpRequest): Promise<VerifyOtpResponse> {
  //   try {
  //     const response = await apiClient.post<VerifyOtpResponse>(
  //       '/auth/organizer/verify-email',
  //       data
  //     );

  //     if (response.success && response.data.token) {
  //       localStorage.setItem('organizer_token', response.data.token);
  //       localStorage.setItem('organizer_user', JSON.stringify(response.data.user));
  //     }

  //     toast.success('Email verified successfully!');
  //     return response;
  //   } catch (error: any) {
  //     const message = error.response?.data?.message || 'OTP verification failed. Please try again.';
  //     toast.error(message);
  //     throw error;
  //   }
  // }

  async verifyEmailOtp(data: VerifyOtpRequest): Promise<VerifyOtpResponse> {
  try {
    const response = await apiClient.post<VerifyOtpResponse>(
      '/auth/organizer/verify-email',
      data
    );

    toast.success('Email verified successfully! Please login.');

    return response;
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      'OTP verification failed. Please try again.';

    toast.error(message);
    throw error;
  }
}
  async createBusinessProfile(data: BusinessProfileRequest): Promise<BusinessProfileResponse> {
    try {
      const formData = new FormData();
      
      Object.keys(data).forEach((key) => {
        const value = data[key as keyof BusinessProfileRequest];
        if (value !== undefined && value !== null) {
          if (value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, String(value));
          }
        }
      });
      
      const response = await apiClient.upload<BusinessProfileResponse>(
        '/auth/organizer/business-profile',
        formData
      );
      
      toast.success('Business profile created successfully!');
      return response;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to create business profile. Please try again.';
      toast.error(message);
      throw error;
    }
  }

  logout(): void {
    localStorage.removeItem('organizer_token');
    localStorage.removeItem('organizer_user');
    toast.success('Logged out successfully');
    window.location.href = '/organizer/login';
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('organizer_token');
    return !!token;
  }

  getCurrentUser(): any {
    const user = localStorage.getItem('organizer_user');
    return user ? JSON.parse(user) : null;
  }

  getToken(): string | null {
    return localStorage.getItem('organizer_token');
  }
}

export const authService = new AuthService();
