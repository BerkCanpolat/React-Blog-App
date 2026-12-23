import { useAuth } from '../context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {

    const { user, isLoading } = useAuth();

    if(isLoading) {
        return <p>Oturum yükleniyor...</p>
    };

    if(!user) {
        return <Navigate to='/login' replace />
    };

    if(user.role !== "admin") {
        return <Navigate to='/' replace />
    }


  return <Outlet />
}

export default AdminRoute