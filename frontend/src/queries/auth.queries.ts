import { useQuery } from "@tanstack/react-query";
import { serviceManager } from "../api/ServiceManager";

export const AUTH_KEYS = {
    me: ["me"]
} as const;

export const useMe = () => {
    return useQuery({
        queryKey: AUTH_KEYS.me,
        queryFn: async () => {
            const response = await serviceManager.auth.getMe();

            return response.data.user;
        },
        enabled: false,
        retry: false
    });
};