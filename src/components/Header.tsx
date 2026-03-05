import { NavLink } from "react-router-dom"
import './Header.scss'
import { useAuth } from "../context/AuthContext"
import logo from "../assets/favicon-32x32.png"

const Header = () => {

  const {user, logout} = useAuth();

  return (
    <div id="menu">
        <ul id="menuList">
          <img src={logo}></img>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/">Startsida</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/books">Böcker</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/profile">Profil</NavLink></li>
            <li id="loginPlacement">
              {
                !user ? <NavLink className={({ isActive }) => isActive ? "navLink active login" : "navLink login"} to="/login">Logga in</NavLink> : <button className="logout" onClick={logout}>Logga ut</button>
              }
              </li>
        </ul>
    </div>
  )
}

export default Header