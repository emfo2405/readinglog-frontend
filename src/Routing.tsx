import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import OneBookPage from "./pages/OneBookPage";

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
        path: "/books/:id",
        element: <OneBookPage />
    },
    {
        path: "/profile",
        element: (
            <ProtectedRoute>
           <ProfilePage /> 
            </ProtectedRoute>
        )
        
    },
    {
        path: "/login",
        element: <LoginPage />
    },
        ]

    }

])

export default router;