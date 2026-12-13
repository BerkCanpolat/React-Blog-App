import type { LoginInput, LoginResponse, LogoutResponse, RefreshResponse, RegisterInput, RegisterResponse, UserResponse } from "../types/auth.types";

export interface IAuthService {
    register(
        data: RegisterInput
    ): Promise<RegisterResponse>;

    login(
        data: LoginInput
    ): Promise<LoginResponse>;

    refreshSession(): Promise<RefreshResponse>;

    getMe(): Promise<UserResponse>;

    logout(): Promise<LogoutResponse>;
}