import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/layouts/MainLayouts";

import Dashboard from "@/pages/Dashboard";
import Transactions from "@/pages/Transactions";
import Settings from "@/pages/Settings";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: "transactions",
                element: <Transactions />,
            },
            {
                path: "settings",
                element: <Settings />,
            },
        ],
    },
]);