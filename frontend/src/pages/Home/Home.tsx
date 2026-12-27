import { Link } from "react-router-dom"
import { ThemePicker } from "../../context/ThemePicker"

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">

        <ThemePicker />

        <h1>Home</h1>
        <Link to={'/register'}>
            <h1 className="text-6xl font-bold underline">Register</h1>
        </Link>
        <Link to={'/login'}>
            <h1>Login</h1>
        </Link>
    </div>
  )
}

export default Home