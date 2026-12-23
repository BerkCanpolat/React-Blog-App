import './App.css'
import Home from './pages/Home/Home'
import { Route, Routes } from 'react-router-dom';
import Deneme from './pages/Home/Deneme';
import AdminRoute from './routes/AdminRoute';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import AdminPanelPage from './pages/admin/AdminPanelPage';

function App() {

  return (
    <Routes>
      < Route path='/' element={<Home />}/>
      < Route path='/register' element={<RegisterPage />}/>
      < Route path='/login' element={<LoginPage />}/>
      < Route path='/deneme' element={<Deneme />}/>
      {/* < Route path='/admin' element={<AdminPanel />}/> */}
      <Route element={<AdminRoute />}>
        <Route path='/admin' element={<AdminPanelPage />}/>
      </Route>
    </Routes>
  )
}

export default App
