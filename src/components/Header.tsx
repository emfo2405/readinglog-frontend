import { NavLink } from "react-router-dom"

const Header = () => {
  return (
    <div>
        <ul>
            <li><NavLink to="/">Startsida</NavLink></li>
            <li><NavLink to="/books">Böcker</NavLink></li>
            <li><NavLink to="/profile">Profil</NavLink></li>
            <li><NavLink to="/review">Recensioner</NavLink></li>
            <li><NavLink to="/onebook">En bok</NavLink></li>
        </ul>
    </div>
  )
}

export default Header