import { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import type {User, LoginCredentials, AuthResponse, AuthContextType} from "../types/auth.types";

//Skapa context
const AuthContext = createContext<AuthContextType | null>(null);

export interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
    //Skapa states för filen
    const [user, setUser] = useState<User | null>(null);


    //Funktion för att logga in en användare med ett API-anrop och data skickas med i form av credentials
    const login = async(credentials: LoginCredentials) => {
        try{
            const res = await fetch("https://readinglog-65ok.onrender.com/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(credentials)
            })

            //Om anropet inte gick bra visas ett felmeddelande
            if(!res.ok) throw new Error("Inloggningen misslyckades");

            //Annars sparas den hämtade data till data
            const data = await res.json() as AuthResponse;

            //Spara token från anropet
            localStorage.setItem("token", data.access);

            //Spara refresh för att kunna förnya token
            localStorage.setItem("refresh", data.refresh);

            //Värden på credentials sätts till default-värden
            setUser({id: "", email: "", username: credentials.username});

            //Kör funktionen check-token för att hämta in användarens uppgifter
            checkToken();

        }catch(error) {
            throw error;
        }
    }

    //Funktion för att logga ut en användare
    const logout = () => {
        //Token tas bort från localStorage
        localStorage.removeItem("token");
        //user sätts till null
        setUser(null);
    }

    //Funktion för att kontrollera giltig token
    const checkToken = async () => {
        //Hämta token från localStorage
        const token = localStorage.getItem("token");

        //Om det inte finns en token stoppas funktionen här
        if(!token) {
            return
        }

        //Annars görs ett api-anrop för att hämta profil
        try {
            const res = await fetch ("https://readinglog-65ok.onrender.com/api/profile/", {
                method: "GET",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": "Bearer " + token
                }
            });

            //Om något går fel med anropet tas token bort och användare sätts till null
            if(!res.ok) {
            localStorage.removeItem("token");
            setUser(null);
            return;
            }

            //Om det går bra sätts responset till data och user sätts till den hämtade informationen
            const data = await res.json();
            setUser(data);

            //Om något går fel tas token bort och user sätts till null
        } catch(error) {
            localStorage.removeItem("token");
            setUser(null);
        }
    }

    //Funktion körs för att kontrollera token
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