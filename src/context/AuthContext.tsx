import { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import type {User, LoginCredentials, AuthResponse, AuthContextType} from "../types/auth.types";

//Skapa context
const AuthContext = createContext<AuthContextType | null>(null);

export interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
    
    const [user, setUser] = useState<User | null>(null);


    //Funktion för att logga in en användare
    const login = async(credentials: LoginCredentials) => {
        try{
            const res = await fetch("https://readinglog-65ok.onrender.com/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(credentials)
            })

            if(!res.ok) throw new Error("Inloggningen misslyckades");

            const data = await res.json() as AuthResponse;

            //Spara token
            localStorage.setItem("token", data.access);

            //Spara refresh för att kunna förnya token
            localStorage.setItem("refresh", data.refresh);

            setUser({id: "", email: "", username: credentials.username});

        }catch(error) {
            throw error;
        }
    }

    //Funktion för att logga ut en användare
    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    }

    //Funktion för att kontrollera giltig token
    const checkToken = async () => {
        const token = localStorage.getItem("token");

        if(!token) {
            return
        }

        try {
            const res = await fetch ("https://readinglog-65ok.onrender.com/api/profile/", {
                method: "GET",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": "Bearer " + token
                }
            });

            if(!res.ok) {
            localStorage.removeItem("token");
            setUser(null);
            return;
            }

            const data = await res.json();
            setUser(data);

        } catch(error) {
            localStorage.removeItem("token");
            setUser(null);
        }
    }

    useEffect(() => {
        checkToken();
    }, []);

    return(
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )

}    

export const useAuth = () : AuthContextType => {
        const context = useContext(AuthContext);

        if(!context) {
            throw new Error("useAuth måste användas inom en AuthProvider");
        }
        return context;
    }