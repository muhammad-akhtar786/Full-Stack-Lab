import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectUser } from '../features/auth/authSlice';

export default function ProtectedRoute() {
  const user = useSelector(selectUser);
  const location = useLocation();
  if (!user) {
    // remember where the user wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
