import { createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    
    useEffect(() => {
        const savedLoggin = localStorage.getItem("isLoggedin")
        if (savedLoggin === "true") {
            setIsLoggedIn(true)
        }
    }, []);


    useEffect(() => {
        localStorage.setItem("isLoggedin", isLoggedIn)
    }, [isLoggedIn]);


    //login logout function

    const login = () => {
        setIsLoggedIn(true);
        localStorage.setItem("isLoggedIn","true")
    }

    const logout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem(i)
    }
}