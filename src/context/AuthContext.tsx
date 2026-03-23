import { createContext, useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AuthContext = createContext<any>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const { setItem, getItem, removeItem } = useLocalStorage();

    useEffect(() => {
        // Simulate an API call to check if the user is authenticated
        const storedUser = getItem("user");
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = ({ username, password }: { username: string, password: string }, navigate: any) => {
        // Simulate an API call to authenticate the user
        const fakeUser = { username, password };
        console.log("Logging in with", fakeUser);
        //will make api call to authenticate user and then set user state
        setUser(fakeUser.username);
        setLoading(false);
        setItem("user", fakeUser.username);
        navigate("/dashboard");
    };

    const logout = (navigate: any) => {
        // Simulate an API call to authenticate the user
        console.log("Logging out");
        setUser(null);
        setLoading(false);
        removeItem("user");
        navigate("/login");
    };

    const register = ({ username, email, password }: { username: string, email: string, password: string }, navigate: any) => {
        // Simulate an API call to authenticate the user
        console.log("Registering user", { username, email, password });
        //will make api call to register user and then set user state
        setUser(null);
        setLoading(false);
        navigate("/login");
    };

    return (
        <AuthContext.Provider value={{ loading, user, login, logout, register }}>
            {children}
        </AuthContext.Provider>);

}

export { AuthContext, AuthProvider };



