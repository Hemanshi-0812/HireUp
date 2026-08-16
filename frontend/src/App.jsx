import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Landing from './pages/Landing';
<<<<<<< HEAD
import Contact from './pages/Contact';
=======
>>>>>>> origin/vedi
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import CandidateDashboard from './pages/dashboards/CandidateDashboard';
import RecruiterDashboard from './pages/dashboards/RecruiterDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

<<<<<<< HEAD
// Recruiter pages
import CompanyProfile from './pages/recruiter/CompanyProfile';
import Jobs from './pages/recruiter/Jobs';
import JobApplicants from './pages/recruiter/JobApplicants';
import Interviews from './pages/recruiter/Interviews';
import LiveInterview from './pages/recruiter/LiveInterview';

=======
>>>>>>> origin/vedi
// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = React.useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
};

<<<<<<< HEAD
const RecruiterRoute = ({ children }) => (
    <ProtectedRoute allowedRoles={['Recruiter']}>{children}</ProtectedRoute>
);

=======
>>>>>>> origin/vedi
const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<Landing />} />
<<<<<<< HEAD
                        <Route path="/contact" element={<Contact />} />
=======
>>>>>>> origin/vedi
                    </Route>

                    {/* Auth Routes */}
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        <Route path="/reset-password/:token" element={<ResetPassword />} />
                    </Route>

                    {/* Dashboard Routes (Protected) */}
                    <Route element={<DashboardLayout />}>
                        <Route path="/candidate-dashboard" element={
                            <ProtectedRoute allowedRoles={['Candidate']}>
                                <CandidateDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/recruiter-dashboard" element={
<<<<<<< HEAD
                            <RecruiterRoute>
                                <RecruiterDashboard />
                            </RecruiterRoute>
                        } />
                        <Route path="/recruiter/company" element={
                            <RecruiterRoute>
                                <CompanyProfile />
                            </RecruiterRoute>
                        } />
                        <Route path="/recruiter/jobs" element={
                            <RecruiterRoute>
                                <Jobs />
                            </RecruiterRoute>
                        } />
                        <Route path="/recruiter/jobs/:id/applicants" element={
                            <RecruiterRoute>
                                <JobApplicants />
                            </RecruiterRoute>
                        } />
                        <Route path="/recruiter/interviews" element={
                            <RecruiterRoute>
                                <Interviews />
                            </RecruiterRoute>
                        } />
                        <Route path="/recruiter/interviews/:id/live" element={
                            <RecruiterRoute>
                                <LiveInterview />
                            </RecruiterRoute>
=======
                            <ProtectedRoute allowedRoles={['Recruiter']}>
                                <RecruiterDashboard />
                            </ProtectedRoute>
>>>>>>> origin/vedi
                        } />
                        <Route path="/admin-dashboard" element={
                            <ProtectedRoute allowedRoles={['Admin']}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        } />
                    </Route>
<<<<<<< HEAD

=======
                    
>>>>>>> origin/vedi
                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
};

export default App;
