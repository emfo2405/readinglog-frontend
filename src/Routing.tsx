import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import OneBookPage from "./pages/OneBookPage";
import BooksPage from "./pages/BooksPage";
import ReviewPage from "./pages/ReviewPage";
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
        path: "/onebook",
        element: <OneBookPage />
    },
    {
        path: "/review",
        element: <ReviewPage />
    },
    {
        path: "/profile",
        element: <ProfilePage />
    },
        ]

    }

])

export default router;