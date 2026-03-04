import { useState } from "react";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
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
    </form>
    </>
  )
}

export default LoginPage