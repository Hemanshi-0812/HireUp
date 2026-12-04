import { Navigate, Outlet } from 'react-router-dom';

export default function AdminProtectedRoute() {
  const adminString = localStorage.getItem('adminAuth');
  if (!adminString) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const admin = JSON.parse(adminString);
    if (!admin.token || admin.role !== 'admin') {
      return <Navigate to="/admin/login" replace />;
    }
  } catch (error) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
