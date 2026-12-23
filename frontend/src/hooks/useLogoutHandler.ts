import { useAuth } from "../context/AuthContext";
import { useLogout } from "../mutations/auth.mutations";
import { clearAccessToken } from "../auth/token";
import { useNavigate } from "react-router-dom";

export const useLogoutHandler = () => {
    const navigate = useNavigate();
    const { setUser } = useAuth();
    const { mutate, isPending, error } = useLogout();

    const logoutHandler = () => {
        mutate(undefined, {
            onSuccess: () => {
                clearAccessToken();
                setUser(null);
                navigate("/", { replace: true })
            }
        });

    }
        return {
            logoutHandler,
            isPending,
            error
        };
};