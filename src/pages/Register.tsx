import { registerUser } from "../apiReq/ReadingLogApi"
import { useState } from "react"
import type { setUser, errorUser } from "../types/auth.types"

const RegisterPage = () => {
const [userInfo, setUserInfo] = useState<setUser>({username:"", email: "", password:"", password2:""});
const [userError, setUserError] = useState<errorUser>({});

const validateUserInput = ((data:setUser) => {

    const validationErrors: errorUser = {};

    if(!data.email) {
        validationErrors.email = "Fyll i en e-postadress!"
    }

    if(!data.username) {
        validationErrors.username = "Fyll i ett användarnamn!"
    }

    if(data.password !== data.password2) {
        validationErrors.password = "Lösenorden måste vara samma i båda fälten!"
    }

    return validationErrors;
})

const submitForm = async(event:any) => {
    event.preventDefault();

    const validationErrors = validateUserInput(userInfo);

    if(Object.keys(validationErrors).length > 0) {
        setUserError(validationErrors);
    } else {
        setUserError({});
    }

    try {
       await registerUser(userInfo);
        console.log("Användare skapad!");
        setUserInfo({username:"", email: "", password:"", password2:""});
    } catch(error:any) {
        setUserError({
            username: error.username?.[0],
            email: error.email?.[0],
            password: error.password?.[0]
        })
    }
    
}

return (
<>

<h1 className="registerHeading">Registrera dig här!</h1>
<div className="formDiv">
       <form className='adminForm' onSubmit={submitForm}>

        <label htmlFor='username'>Användarnamn:</label><br/>
        <input type='text' id='username' name='username' required value={userInfo.username} onChange={(e) => setUserInfo({...userInfo, username: e.target.value})}></input><br/>

        {userError.username && (
            <p>{userError.username}</p>
        )}

        <label htmlFor='email'>Användarnamn:</label><br/>
        <input type='email' id='email' name='email' required value={userInfo.email} onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}></input><br/>

        {userError.email && (
            <p>{userError.email}</p>
        )}

        <label htmlFor='password'>Lösenord:</label><br/>
        <input type='password' id='password' name='password' required value={userInfo.password} onChange={(e) => setUserInfo({...userInfo, password: e.target.value})}></input><br/>

        <label htmlFor='password2'>Upprepa lösenord:</label><br/>
        <input type='password' id='password2' name='password2' required value={userInfo.password2} onChange={(e) => setUserInfo({...userInfo, password2: e.target.value})}></input><br/>

        {userError.password && (
            <p>{userError.password}</p>
        )}
        
        <input className='adminButton' type='submit' value="Lägg till"></input>
    </form> 
   </div> 
</>   
)


}

export default RegisterPage