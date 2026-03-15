import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import './LoginPage.scss'

const LoginPage = () => {
  //States definieras för sidan  
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

//Login och user hämtas från useAuth och navigate används från useNavigate
const {login, user} = useAuth();
const navigate = useNavigate();

//Kontrollera om en användare är inloggad, i så fall omdirigeras den till profilen
useEffect(() => {
  if(user) {
    navigate("/profile");
  }
}, [user])

//När ett formulär skickas in körs den här funktionen
const handleSubmit = async (event: any) => {
    event.preventDefault();
    //Error sätts till tomt
    setError('');

    //Funktion för att logga in en användare med username och password körs
    try {
      setLoading(true);
      await login({username, password});
      //Om inloggningen lyckas omdirigeras användaren till profil-sidan
      navigate("/profile");
      //Laddning sätts till false
      setLoading(false);

      //Om något går fel dyker felmeddelanden upp
    } catch(error) {
      setError("Inloggningen misslyckades, kontrollera e-post och lösenord!");
      setLoading(false);
    }
}

//Det som returneras för sidan
  return (
    <>
    <h1>Logga in med dina uppgifter</h1>
          {error && (
            <p className="error">{error}</p>
        )}    
<div className="formDiv">
  {/*Formulär som kör funktionen handleSubmit vid inskickning */}

    <form onSubmit={handleSubmit}>
      {/*Om error-meddelanden finns visas de här */}

        {/*Username och password sätts till de värden som användaren skriver in i formuläret */}
        <label htmlFor="username">Användarnamn:</label><br/>
        <input type="text" id="username" required value={username} onChange={(e) => setUsername(e.target.value)}></input><br/>

        <label htmlFor="password">Lösenord:</label><br/>
        <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)}></input><br/>

        <input type="submit" value="Logga in"></input>

        {/*När laddning sätts till true visas laddar... meddelandet */}
        {loading && (
          <p className="loadingMessage">Kontrollerar uppgifter...</p>
        )}
    </form>
</div>
    </>
  )
}

export default LoginPage