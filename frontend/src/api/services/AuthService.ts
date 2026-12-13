import { API_CONFIG } from "../core/APIConfig";
import { BaseService } from "../core/BaseService";
import type { IAuthService } from "../interfaces/IAuthService";
import type { RegisterInput, RegisterResponse, LoginResponse, RefreshResponse, UserResponse, LogoutResponse, LoginInput } from "../types/auth.types";

export class AuthService extends BaseService implements IAuthService {

    constructor() {
        super(API_CONFIG.BASE_URL);
    }


    register(data: RegisterInput): Promise<RegisterResponse> {
        return this.http.post<RegisterResponse,RegisterInput>(
            "/api/auth/register",
            data
        );
    }
    login(data: LoginInput): Promise<LoginResponse> {
        return this.http.post<LoginResponse,LoginInput>(
            "/api/auth/login",
            data
        );
    }


    refreshSession(): Promise<RefreshResponse> {
        return this.http.post<RefreshResponse>(
            "/api/auth/refresh"
        )
    }
    getMe(): Promise<UserResponse> {
        return this.http.get<UserResponse>(
            "/api/auth/me"
        )
    }
    logout(): Promise<LogoutResponse> {
        return this.http.post<LogoutResponse>(
            "/api/auth/logout"
        );
    }


}