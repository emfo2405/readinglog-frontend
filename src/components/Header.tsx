import { NavLink } from "react-router-dom"

const Header = () => {
  return (
    <div>
        <ul>
            <li><NavLink to="/">Startsida</NavLink></li>
            <li><NavLink to="/books">Böcker</NavLink></li>
            <li><NavLink to="/profile">Profil</NavLink></li>
        </ul>
    </div>
  )
}

export default Header