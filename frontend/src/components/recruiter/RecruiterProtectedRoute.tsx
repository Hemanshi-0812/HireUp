import { Navigate, Outlet } from 'react-router-dom';

export default function RecruiterProtectedRoute() {
  const authString = localStorage.getItem('recruiterAuth');
  if (!authString) {
    return <Navigate to="/recruiter/login" replace />;
  }

  try {
    const auth = JSON.parse(authString);
    if (!auth.token || auth.role !== 'recruiter') {
      return <Navigate to="/recruiter/login" replace />;
    }
  } catch (error) {
    return <Navigate to="/recruiter/login" replace />;
  }

  return <Outlet />;
}
