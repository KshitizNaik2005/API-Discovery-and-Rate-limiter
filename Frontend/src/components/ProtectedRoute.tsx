import { Navigate, Outlet } from 'react-router-dom';

const AUTH_TOKEN_KEY = 'authToken';

export default function ProtectedRoute() {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
