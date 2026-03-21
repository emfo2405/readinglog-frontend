import { registerUser } from "../apiReq/ReadingLogApi"
import { useState } from "react"
import type { setUser, errorUser } from "../types/auth.types"
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
//Skapar states för sidan
const [userInfo, setUserInfo] = useState<setUser>({username:"", email: "", password:"", password2:""});
const [userError, setUserError] = useState<errorUser>({});
const [loading, setLoading] = useState<boolean>(false);

const navigate = useNavigate();

//Funktion för att validera input i formulär
const validateUserInput = ((data:setUser) => {

    const validationErrors: errorUser = {};

    //Kontroll att e-postadress fylls i
    if(!data.email) {
        validationErrors.email = "Fyll i en e-postadress!"
    }
    //Kontroll av att användarnamn fylls i 
    if(!data.username) {
        validationErrors.username = "Fyll i ett användarnamn!"
    }
    //Kontroll av att lösenord är samma i båda fälten
    if(data.password !== data.password2) {
        validationErrors.password = "Lösenorden måste vara samma i båda fälten!"
    }

    return validationErrors;
})

//Funktion för att hantera inskickning av formulär
const submitForm = async(event:any) => {
    event.preventDefault();

    //validationErrors sätts till den kontroll som görs av argumentet userInfo
    const validationErrors = validateUserInput(userInfo);

    //Om det finns några felmeddelanden sätts de till userError
    if(Object.keys(validationErrors).length > 0) {
        setUserError(validationErrors);
    //Annars sätts userError till tomt
    } else {
        setUserError({});
    }
    //Funktionen registerUser körs med userInfo
    try {
        setLoading(true);
       await registerUser(userInfo);
       //userInfo sätts till default-värden
        setUserInfo({username:"", email: "", password:"", password2:""});
        setLoading(false);
        //Navigera till inloggningssida vid en korrekt registrering
        navigate("/login");
        //Om backend skickar med felmeddelanden sätts de till userError
    } catch(error:any) {
        setUserError({
            username: error.username?.[0],
            email: error.email?.[0],
            password: error.password?.[0]
        })
        setLoading(false);
    }
    
}

//Det som returneras av sidan
return (
<>

<h1 className="registerHeading">Registrera dig här!</h1>
<div className="formDiv">
{/*Formulär för att registrera en användare som skickas in med funktionen submitForm */}
       <form className='adminForm' onSubmit={submitForm}>

        <label htmlFor='username'>Användarnamn:</label><br/>
        {/*När fältet uppdateras sätts userInfo.username till det nya värdet */}
        <input type='text' id='username' name='username' required value={userInfo.username} onChange={(e) => setUserInfo({...userInfo, username: e.target.value})}></input><br/>

        {/*Felmeddelanden för username skrivs ut */}
        {userError.username && (
            <p className="errorUsername">{userError.username}</p>
        )}

        <label htmlFor='email'>E-postadress:</label><br/>
        {/*När fältet uppdateras sätts userInfo.email till det nya värdet */}
        <input type='email' id='email' name='email' required value={userInfo.email} onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}></input><br/>

        {/*Felmeddelanden för email skrivs ut */}
        {userError.email && (
            <p className="errorEmail">{userError.email}</p>
        )}

        <label htmlFor='password'>Lösenord:</label><br/>
        {/*När fältet uppdateras sätts userInfo.password till det nya värdet */}
        <input type='password' id='password' name='password' required value={userInfo.password} onChange={(e) => setUserInfo({...userInfo, password: e.target.value})}></input><br/>

        <label htmlFor='password2'>Upprepa lösenord:</label><br/>
        {/*När fältet uppdateras sätts userInfo.password2 till det nya värdet */}
        <input type='password' id='password2' name='password2' required value={userInfo.password2} onChange={(e) => setUserInfo({...userInfo, password2: e.target.value})}></input><br/>

        {/*Felmeddelanden för password skrivs ut */}
        {userError.password && (
            <p className="errorPassword">{userError.password}</p>
        )}
        
        <input className='adminButton' type='submit' value="Lägg till"></input>

        {loading && (
          <p className="loadingMessage">Kontrollerar uppgifter...</p>
        )}
    </form> 
   </div> 
</>   
)


}

export default RegisterPage