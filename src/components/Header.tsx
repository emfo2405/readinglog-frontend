import { NavLink } from "react-router-dom"
import './Header.scss'
import { useAuth } from "../context/AuthContext"
import { useState } from "react"

const Header = () => {
  //States för att hålla koll på om menyn är öppnad eller stängd 
  const [menuOpen, setMenuOpen] = useState(false);
//Använder user och logout från useAuth hook
  const {user, logout} = useAuth();

  //Funktion för att hantera klick på menyn
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }

  return (
    <>
  {/*Meny skapas med länkar som får klass baserat på vilken sida besökaren är inne på*/}
    <div id="menu">
        <ul id="menuList">
          <div className="menuWidth">
          <NavLink to="/" className="logoLink"><img src="/bookLogo.png" /></NavLink>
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
            </div>
        </ul>
    </div>

  {/*Meny för små skärmar*/}
      <div id="menuMobile">
        <div className="headerLogo">

          <NavLink to="/" className="logoLink"><img src="/bookLogo.png" /></NavLink>
          <p className="pageTitel">Bokcirkeln</p>
        <div className="menuSymbolsDiv">
            {!menuOpen && (
                <span className="material-symbols-outlined menuSymbol" onClick={toggleMenu}>menu</span>
            )}

            {menuOpen && (
                <span className="material-symbols-outlined menuSymbol" onClick={toggleMenu}>close</span>
            )}
</div>
</div>
            {menuOpen && (
            
        <ul id="menuListMobile">

            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/" onClick={toggleMenu}>Startsida</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/books" onClick={toggleMenu}>Böcker</NavLink></li>
            <li><NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/profile" onClick={toggleMenu}>Profil</NavLink></li>
            <div>
            {/*Om en användare inte är inloggad ska registrera meny-val finnas */}
            <li>
              {
              !user ? <NavLink className={({ isActive }) => isActive ? "navLink active" : "navLink"} to="/register" onClick={toggleMenu}>Registrera</NavLink> : ""
              } 
              </li>
              {/*Om en användare inte är inloggad ska den kunna välja att logga in annars logga ut */}
            <li >
              {
                !user ? <NavLink className={({ isActive }) => isActive ? "navLink active login" : "navLink login"} to="/login" onClick={toggleMenu}>Logga in</NavLink> : <button className="logout" onClick={logout}>Logga ut</button>
              }
              </li>
            </div> 
        </ul>
)}
    </div>
</>
  )
}

export default Header