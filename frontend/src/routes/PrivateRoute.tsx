import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export function PrivateRoute() {
    const auth = useAuth()
    const location = useLocation();

    if (auth?.loading) {
        return <p className="top-1/2 right-1/2 absolute">carregando...</p>;
    }

    return auth?.authenticated ? <Outlet /> : <Navigate to="/login" state={{from: location}} replace />
}