import Button from "../../components/ui/Button";
import ErrorMessage from "../../components/ui/ErrorMessage";
import { useAuth } from "../../context/AuthContext"
import { useLogoutHandler } from "../../hooks/useLogoutHandler";

const AdminPanelPage = () => {

  const { user } = useAuth();

  const { logoutHandler, isPending, error } = useLogoutHandler();


  return (
    <div>
      AdminPanel
      <h1>{user?.role}</h1>

      <ErrorMessage message={error?.message}/>

      <Button
        onClick={logoutHandler}
        isPending={isPending}
        pendingText="Çıkış Yapılıyor.."
      >
        Çıkış Yap
      </Button>
    </div>
  )
}

export default AdminPanelPage