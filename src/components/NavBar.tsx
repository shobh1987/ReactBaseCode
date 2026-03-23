import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    return (
        <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
            <div className="container-fluid">
                {user ?
                    <>
                        <h1 className="navbar-title">My App</h1>
                        <ul className="navbar-nav">
                            <li className="nav-item"><a className="nav-link active" href="/">Home</a></li>
                            <li className="nav-item"><a className="nav-link" href="/dashboard">Dashboard</a></li>
                            <li className="nav-item"><a className="nav-link" href="/todo">TODO</a></li>
                            <li className="nav-item"><button className="btn btn-link nav-link" onClick={() => logout(navigate)}>Logout</button></li>
                        </ul> </> :
                    <ul className="navbar-nav">
                        <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
                        <li className="nav-item"><a className="nav-link" href="/login">Login</a></li>
                        <li className="nav-item"><a className="nav-link" href="/register">Register</a></li>
                    </ul>
                }
            </div>
        </nav>
    );
}

export default NavBar;