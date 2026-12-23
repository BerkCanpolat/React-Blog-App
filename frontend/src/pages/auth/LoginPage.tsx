import { Link, useNavigate } from "react-router-dom"
import { useLogin } from "../../mutations/auth.mutations";
import { useAuth } from "../../context/AuthContext";
import { useForm, type SubmitHandler } from "react-hook-form";
import { loginSchema, type LoginFormData } from "../../schemas/auth.login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { setAccessToken } from "../../auth/token";
import ErrorMessage from "../../components/ui/ErrorMessage";
import TextField from "../../components/forms/TextField";
import Button from "../../components/ui/Button";

const LoginPage = () => {

    const navigate = useNavigate();
    const loginMutation = useLogin();

    const { setUser } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit: SubmitHandler<LoginFormData> = (data) => {
        loginMutation.mutate(data, {
            onSuccess: (response) => {
                const { accessToken, user } = response.data;

                setAccessToken(accessToken);

                setUser(user);

                if(user.role === "admin") {
                    navigate('/admin', { replace: true })
                } else {
                    navigate('/deneme', { replace: true });
                }

            }
        })
    };




  return (
    <div>
        <Link to={'/'}>
            <h1>HOME</h1>
        </Link>

        <form onSubmit={handleSubmit(onSubmit)}>

            <TextField
                label="E-mail"
                type="email"
                error={errors.email?.message}
                {...register("email")}
                placeholder="Mailinizi girin"
            />

            <TextField 
                label="Şifre"
                type="password"
                error={errors.password?.message}
                {...register("password")}
                placeholder="Şifrenizi Girin"
            />

            <ErrorMessage message={loginMutation.error?.message} />

            {/* <button
            type="submit"
            disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button> */}

            <Button 
                type="submit" 
                isPending={loginMutation.isPending} 
                pendingText="Giriş Yapılıyor..."
            >
                Giriş Yap
            </Button>
        </form>
    </div>
  )
}

export default LoginPage