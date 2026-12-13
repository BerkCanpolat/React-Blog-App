import { AuthService } from "./services/AuthService";

export const serviceManager = {
    auth: new AuthService()
} as const;