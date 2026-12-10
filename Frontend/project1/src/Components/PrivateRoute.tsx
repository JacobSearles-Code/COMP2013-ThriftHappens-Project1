import {Outlet, Navigate} from "react-router-dom";
import useAuth from "../Hooks/useAuth.ts";
import type { UserRole } from "../Types/authTypes.ts";

interface PrivateRouteProps {
    requiredRole: UserRole;
}

export default function PrivateRoute({requiredRole}: PrivateRouteProps) {
    const {currentUser, isAuthenticated} = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (currentUser?.role !== requiredRole) {
        return <Navigate to="/not-authorized" replace />;
    }
    return <Outlet />;
}