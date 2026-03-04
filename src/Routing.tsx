import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import Layout from "./components/Layout";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "/books",
        element: <BooksPage />
    },
    {
        path: "/profile",
        element: <ProfilePage />
    },
    {
        path: "/login",
        element: <LoginPage />
    },
        ]

    }

])

export default router;