import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { AuthUser } from "../api/types/auth.types";
import { useQueryClient } from "@tanstack/react-query";
import { AUTH_KEYS, useMe } from "../queries/auth.queries";
import { serviceManager } from "../api/ServiceManager";
import { clearAccessToken, setAccessToken } from "../auth/token";

interface AuthContextValue {
    user: AuthUser | null;
    // setUser: Dispatch<SetStateAction<AuthUser | null>>;
    setUser: (user: AuthUser | null) => void;
    isLoading: boolean
}

interface AuthProviderProps {
    children: ReactNode;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const queryClient = useQueryClient();

    const { data: user, refetch } = useMe();

    const [isLoading, setIsLoading] = useState(true);

    const hasRestoredSession = useRef(false);


// BİR DİĞER YÖNTEM
//
//     const setUser = useCallback(
//     (value: SetStateAction<AuthUser | null>) => {
//         queryClient.setQueryData<AuthUser | null>(
//             AUTH_KEYS.me,
//             (previousUser) =>
//                 typeof value === "function"
//                     ? value(previousUser ?? null)
//                     : value
//         );
//     },
//     [queryClient]
// );

    const setUser = useCallback(
    (user: AuthUser | null) => {
        queryClient.setQueryData(
            AUTH_KEYS.me,
            user
        );
    },
    [queryClient],
);

    useEffect(() => {

        if (hasRestoredSession.current) {
            return;
        };

        hasRestoredSession.current = true;

        const restoreSession = async () => {
            try {
                const refreshResponse = await serviceManager.auth.refreshSession();

                setAccessToken(refreshResponse.data.accessToken);

                await refetch({
                    throwOnError: true,
                });


            } catch {
                clearAccessToken();
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        restoreSession();

    }, [refetch,setUser]);

    return (
        <AuthContext.Provider value={{ user: user ?? null, setUser, isLoading}}>
            { children }
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);

    if(!context) {
        throw new Error("UseAuth must be used inside AuthProvider.");
    }

    return context
}