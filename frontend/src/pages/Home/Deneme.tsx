import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import { useLogoutHandler } from "../../hooks/useLogoutHandler";
import ErrorMessage from "../../components/ui/ErrorMessage";

const Deneme = () => {



    const { user, isLoading } = useAuth();
    const { logoutHandler, isPending, error } = useLogoutHandler();

    if(isLoading) {
        return <p>Yükleniyor..</p>
    }

  return (
    <div>
        DENEME SAYFASI

        <h2>Hoşgeldin: {user?.name}</h2>
        <h2>Email: {user?.email}</h2>
        <h2>Rol: {user?.role}</h2>

        <ErrorMessage message={error?.message}/>

        <Button
            onClick={logoutHandler}
            isPending={isPending}
            pendingText="Çıkış Yapılıyor..."
        >
            Çıkış Yap
        </Button>
    </div>
  )
}

export default Deneme