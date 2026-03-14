import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
    children: ReactNode
}

//Om en sida är markerad med protectedroute ska en besökare navigeras till login om den inte är inloggad
const ProtectedRoute : React.FC<ProtectedRouteProps> = ({children}) => {
    //user hämtas från useAuth
    const {user} = useAuth();

    //Om ingen user finns navigeras den till login
    if(!user) {
        return <Navigate to="/login" replace/>
    }

    return(
        <>
        {children}
        </>
    )
}

export default ProtectedRoute