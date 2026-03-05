import { NavLink } from "react-router-dom"
import './Header.scss'

const Header = () => {
  return (
    <div id="menu">
        <ul id="menuList">
            <li><NavLink to="/">Startsida</NavLink></li>
            <li><NavLink to="/books">Böcker</NavLink></li>
            <li><NavLink to="/profile">Profil</NavLink></li>
            <li><NavLink to="/login">Logga in</NavLink></li>
        </ul>
    </div>
  )
}

export default Header