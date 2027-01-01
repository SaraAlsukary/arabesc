import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { ErrorPage } from "./components/ErrorPage";
import { NotFoundPage } from "./components/NotFoundPage";
import { Layout } from "./Layouts/MainLayout";

// تحميل كسول (Lazy Loading) لتظهر شاشة LoadingPage أثناء جلب الصفحة
const HomePage = lazy(() => import("./pages/HomePage"));

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
]);
