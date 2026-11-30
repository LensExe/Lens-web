import { backendGet, backendPost } from "@/lib/backend-api";
import type { ApiObject } from "@/types/common";
import type { ApiUser } from "@/types/identity";
import type {
  AuthChangePasswordDto,
  AuthEmailDto,
  AuthLoginDto,
  AuthLogoutDto,
  AuthOtpDto,
  AuthRefreshDto,
  AuthRegisterDto,
  AuthResetPasswordDto,
  GoogleExchangeQueryDto,
} from "@/types/auth";

export interface AuthSession {
  user: ApiUser;
  roles?: string[];
  email_verified?: boolean;
  expires_in?: number;
}

export const register = (body: AuthRegisterDto) =>
  backendPost<AuthSession, AuthRegisterDto>("/auth/register", body);

export const login = (body: AuthLoginDto) =>
  backendPost<AuthSession, AuthLoginDto>("/auth/login", body);

export const refreshToken = (body: AuthRefreshDto = {}) =>
  backendPost<{ success: boolean; expires_in?: number }, AuthRefreshDto>("/auth/refresh", body);

export const logout = (body: AuthLogoutDto = {}) =>
  backendPost<ApiObject, AuthLogoutDto>("/auth/logout", body);

export const changePassword = (body: AuthChangePasswordDto) =>
  backendPost<ApiObject, AuthChangePasswordDto>("/auth/change-password", body);

export const sendForgotPasswordOtp = (body: AuthEmailDto) =>
  backendPost<ApiObject, AuthEmailDto>("/auth/forgot-password/send-otp", body);

export const verifyForgotPasswordOtp = (body: AuthOtpDto) =>
  backendPost<{ reset_token: string }, AuthOtpDto>("/auth/forgot-password/verify", body);

export const resetPassword = (body: AuthResetPasswordDto) =>
  backendPost<ApiObject, AuthResetPasswordDto>("/auth/forgot-password/reset", body);

/** POST /api/v1/auth/email/send-otp; the backend sends to the authenticated user's email. */
export const sendEmailVerificationOtp = () =>
  backendPost<ApiObject>("/auth/email/send-otp");

/** POST /api/v1/auth/email/verify with the target email and six-digit OTP. */
export const verifyEmail = (body: AuthOtpDto) =>
  backendPost<ApiObject, AuthOtpDto>("/auth/email/verify", {
    ...body,
    email: body.email.trim(),
  });

export const getGoogleLoginUrl = () =>
  backendGet<{ authorization_url: string }>("/keycloak/google/login");

// `/keycloak/google/callback` redirects the browser; exchange its one-time code below.
export const exchangeGoogleCode = (query: GoogleExchangeQueryDto) =>
  backendGet<AuthSession>("/keycloak/google/exchange", query);
