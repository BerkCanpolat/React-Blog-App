import { useMutation } from "@tanstack/react-query"
import { serviceManager } from "../api/ServiceManager"

export const useRegister = () => {
    return useMutation({
        mutationFn: serviceManager.auth.register.bind(
            serviceManager.auth
        ),
    });
};

export const useLogin = () => {
    return useMutation({
        mutationFn: serviceManager.auth.login.bind(
            serviceManager.auth
        ),
    });
};

export const useLogout = () => {
    return useMutation({
        mutationFn: serviceManager.auth.logout.bind(
            serviceManager.auth
        ),
    });
};