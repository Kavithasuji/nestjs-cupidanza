export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  password: string;
  confirmPassword: string;
  professionalType: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
}

export interface VerifyOtpRequest {
  otp: string;
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  password: string;
  confirmPassword: string;
  professionalType: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface BusinessProfileRequest {
  businessName: string;
  businessType: string;
  gstNumber?: string;
  businessAddress: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  website?: string;
  businessDescription: string;
  businessLogo?: File;
  businessBanner?: File;
}

export interface BusinessProfileResponse {
  success: boolean;
  message: string;
  data: BusinessProfile;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  professionalType: string;
  isEmailVerified: boolean;
  businessProfile?: BusinessProfile;
}

export interface BusinessProfile {
  id: string;
  businessName: string;
  businessType: string;
  gstNumber?: string;
  businessAddress: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  website?: string;
  businessDescription: string;
  businessLogo?: string;
  businessBanner?: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: 'organizer';
  exp: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}
