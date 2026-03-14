import Header from "./Header"
import { Outlet } from "react-router-dom"

//Layout för sidan
const Layout = () => {
  return (
    <div>
        <Header />
        <main>
            <Outlet />
        </main>
        <footer>
            Bokcirkeln <br /> est. 2026
        </footer>
    </div>
  )
}

export default Layout