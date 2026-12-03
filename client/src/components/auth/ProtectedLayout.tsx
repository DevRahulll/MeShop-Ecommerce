import { useAuth } from "@clerk/react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store";
import { Commonloader } from "../common/Loader";

export function ProtectedLayout() {
    const { isLoaded, isSignedIn } = useAuth();
    const { isBootStrapped, status } = useAuthStore();
    const location = useLocation();

    if (!isLoaded || (isSignedIn && (!isBootStrapped || status === "loading")))
        return <Commonloader />;

    if (!isSignedIn) {
        return (
            <Navigate
                to={"/sign-in"}
                replace
                state={{ from: `${location.pathname}${location.search}` }}
            />
        );
    }

    return <Outlet />;
}
