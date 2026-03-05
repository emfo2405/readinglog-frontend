import { NavLink } from "react-router-dom"
import './Header.scss'
import { useAuth } from "../context/AuthContext"

const Header = () => {

  const {user, logout} = useAuth();

  return (
    <div id="menu">
        <ul id="menuList">
            <li><NavLink to="/">Startsida</NavLink></li>
            <li><NavLink to="/books">Böcker</NavLink></li>
            <li><NavLink to="/profile">Profil</NavLink></li>
            <li>
              {
                !user ? <NavLink to="/login">Logga in</NavLink> : <button onClick={logout}>Logga ut</button>
              }
              </li>
        </ul>
    </div>
  )
}

export default Header