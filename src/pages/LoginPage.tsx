import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const LoginPage = () => {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const {login, user} = useAuth();
const navigate = useNavigate();

//Kontrollera användare
useEffect(() => {
  if(user) {
    navigate("/profile");
  }
}, [user])

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      await login({username, password});
      navigate("/profile");
      setLoading(false);
    } catch(error) {
      setError("Inloggningen misslyckades, kontrollera e-post och lösenord!");
      setLoading(false);
    }
}

  return (
    <>
    <h1>Logga in med dina uppgifter</h1>

    <form onSubmit={handleSubmit}>
        {error && (
            <p className="error">{error}</p>
        )}
        <label htmlFor="username">Användarnamn:</label><br/>
        <input type="text" id="username" required value={username} onChange={(e) => setUsername(e.target.value)}></input><br/>

        <label htmlFor="password">Lösenord:</label><br/>
        <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)}></input><br/>

        <input type="submit" value="Logga in"></input>

        {loading && (
          <p>Laddar...</p>
        )}
    </form>
    </>
  )
}

export default LoginPage