import { createBrowserRouter } from "react-router-dom";
import { CustomerLayout } from "./components/layout/CutomerLayout";
import { PublicOnlyLayout } from "./components/auth/PublicLayout";
import { SignInPage } from "./pages/auth/Sign-in";
import { SignUpPage } from "./pages/auth/Sign-up";
import { ProtectedLayout } from "./components/auth/ProtectedLayout";
import { RoleGuardLayout } from "./components/auth/RoleGuardLayout";
import { AdminLayout } from "./components/layout/AdminLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <CustomerLayout />,
        children: [
            {
                index: true,
            },
            {
                element: <PublicOnlyLayout />,
                children: [
                    {
                        path: "sign-in/*",
                        element: <SignInPage />,
                    },
                    {
                        path: "sign-up/*",
                        element: <SignUpPage />,
                    },
                ],
            },
        ],
    },
    {
        element: <ProtectedLayout />,
        children: [
            {
                element: <RoleGuardLayout allow={["admin"]} />,
                children: [
                    {
                        path: "/admin",
                        element: <AdminLayout />,

                        children: [],
                    },
                ],
            },
        ],
    },
]);
