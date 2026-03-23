import { BrowserRouter as Routers, Routes, Route } from "react-router-dom";
import HomePage from "../pages/Home";
import DashboardPage from "../pages/Dashboard";
import LoginPage from "../pages/Login";
import RegisterPage from "../pages/Register";
import PrivateRoute from "../middleware/PrivateRoute";
import NavBar from "./NavBar";
import TodoPage from "../pages/TodoPage";
const NavRoute = () => {
    return (
        <Routers>
            <NavBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={
                    <PrivateRoute>
                        <DashboardPage />
                    </PrivateRoute>
                } />
                <Route path="/todo" element={
                    <PrivateRoute>
                        <TodoPage />
                    </PrivateRoute>
                } />
            </Routes>
        </Routers>
    );
}

export default NavRoute;