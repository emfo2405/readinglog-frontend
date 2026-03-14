import { NavLink } from "react-router-dom"
import './Header.scss'
import { useAuth } from "../context/AuthContext"

const Header = () => {
//Använder user och logout från useAuth hook
  const {user, logout} = useAuth();

  return (
  //Meny skapas med länkar som får klass baserat på vilken sida besökaren är inne på
    <div id="menu">
        <ul id="menuList">
          <img src="/favicon-32x32.png"></img>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/">Startsida</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/books">Böcker</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/profile">Profil</NavLink></li>
            <div id="loginPlacement">
            {/*Om en användare inte är inloggad ska registrera meny-val finnas */}
            <li>
              {
              !user ? <NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/register">Registrera</NavLink> : ""
              } 
              </li>
              {/*Om en användare inte är inloggad ska den kunna välja att logga in annars logga ut */}
            <li >
              {
                !user ? <NavLink className={({ isActive }) => isActive ? "navLink active login" : "navLink login"} to="/login">Logga in</NavLink> : <button className="logout" onClick={logout}>Logga ut</button>
              }
              </li>
            </div>  
        </ul>
    </div>
  )
}

export default Header