import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../../mutations/auth.mutations";
import { useForm, type SubmitHandler } from "react-hook-form";
import { registerSchema, type RegisterFormData } from "../../schemas/auth.register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import ErrorMessage from "../../components/ui/ErrorMessage";
import TextField from "../../components/forms/TextField";
import Button from "../../components/ui/Button";

const RegisterPage = () => {

    const registerMutation = useRegister();

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit: SubmitHandler<RegisterFormData> = (data) => {
        registerMutation.mutate(
            {
                name: data.name,
                email: data.email,
                password: data.password
            },
            {
                onSuccess: () => {
                    reset();
                    navigate('/login', { replace: true });
                },
            },
        );
    };

    

  return (
    <div>
        <Link to={'/'}>
            <h1>HOME</h1>
        </Link>

        <form onSubmit={handleSubmit(onSubmit)}>

            <TextField 
                label="İsim"
                type="text"
                placeholder="İsim Gir"
                {...register("name")}
                error={errors.name?.message}
            />

            <TextField 
                label="E-mail"
                type="email"
                placeholder="Email Gir"
                {...register("email")}
                error={errors.email?.message}
            />

                <TextField 
                label="Şifre"
                type="password"
                placeholder="Şifreni Gir"
                {...register("password")}
                error={errors.password?.message}
            />
                
                <TextField 
                label="Şifre Tekrar"
                type="password"
                placeholder="Şifrenizi tekrar girin"
                {...register("confirmPassword")}
                error={errors.confirmPassword?.message}
            />



                <ErrorMessage message={registerMutation.error?.message}/>

                {/* <button 
                    type="submit"
                    disabled={registerMutation.isPending}
                >
                    {registerMutation.isPending ? "Kayıt Olunuyor..." : "Kayıt Ol"}
                </button> */}
                <Button
                    type="submit"
                    isPending={registerMutation.isPending}
                    pendingText="Kayıt Yapılıyor.."
                >
                    Kayıt Ol
                </Button>
        </form>
    </div>
  )
}

export default RegisterPage