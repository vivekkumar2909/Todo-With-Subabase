import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "@clerk/clerk-expo";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const { isLoaded, userId } = useAuth();
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (isLoaded) {
            setUser(userId ? { id: userId } : null);
        }
    }, [isLoaded, userId]);

    return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);
