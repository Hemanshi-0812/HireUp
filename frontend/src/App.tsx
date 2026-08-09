import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from '@/pages/Landing';
import Auth from '@/pages/Auth';
import DashboardLayout from '@/layouts/DashboardLayout';
import CandidateDashboard from '@/pages/dashboards/CandidateDashboard';
import CandidateProfile from '@/pages/dashboards/CandidateProfile';
import CandidateSettings from '@/pages/dashboards/CandidateSettings';
import ResumeProfile from '@/pages/dashboards/ResumeProfile';
import AIInsights from '@/pages/dashboards/AIInsights';
import CareerAssistant from '@/pages/dashboards/CareerAssistant';
import InterviewPrep from '@/pages/dashboards/InterviewPrep';
import InterviewSession from '@/pages/dashboards/interview/InterviewSession';
import InterviewReport from '@/pages/dashboards/interview/InterviewReport';
import SkillAnalytics from '@/pages/dashboards/SkillAnalytics';
import AdminDashboard from '@/pages/dashboards/AdminDashboard';
import AdminLogin from '@/pages/admin/AdminLogin';
import CompanyManagement from '@/pages/admin/CompanyManagement';
import UserManagement from '@/pages/admin/UserManagement';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import JobSearch from '@/pages/JobSearch';
import PlacementCalendar from '@/pages/dashboards/PlacementCalendar';

// Recruiter
import RequestAccess from '@/pages/recruiter/RequestAccess';
import RecruiterLogin from '@/pages/recruiter/RecruiterLogin';
import SetNewPassword from '@/pages/recruiter/SetNewPassword';
import RecruiterProtectedRoute from '@/components/recruiter/RecruiterProtectedRoute';
import RecruiterDashboard from '@/pages/recruiter/RecruiterDashboard';
import CompanyProfile from '@/pages/recruiter/CompanyProfile';
import JobList from '@/pages/recruiter/JobList';
import JobForm from '@/pages/recruiter/JobForm';
import JobApplicants from '@/pages/recruiter/JobApplicants';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Candidate Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
          <Route path="/candidate/profile" element={<CandidateProfile />} />
          <Route path="/candidate/settings" element={<CandidateSettings />} />
          <Route path="/candidate/resume" element={<ResumeProfile />} />
          <Route path="/candidate/skills" element={<SkillAnalytics />} />
          <Route path="/candidate/career-assistant" element={<CareerAssistant />} />
          <Route path="/candidate/interview-prep" element={<InterviewPrep />} />
          <Route path="/candidate/interview-prep/session/:id" element={<InterviewSession />} />
          <Route path="/candidate/interview-prep/report/:id" element={<InterviewReport />} />
          
          {/* Shared Routes nested in Dashboard for Candidate */}
          <Route path="/candidate/calendar" element={<PlacementCalendar />} />
          <Route path="/candidate/jobs" element={<JobSearch />} />
        </Route>

        {/* Recruiter Public Auth Routes */}
        <Route path="/recruiter/request-access" element={<RequestAccess />} />
        <Route path="/recruiter/login" element={<RecruiterLogin />} />
        <Route path="/recruiter/set-new-password" element={<SetNewPassword />} />

        {/* Recruiter Protected Routes */}
        <Route element={<RecruiterProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/recruiter/profile" element={<CompanyProfile />} />
            <Route path="/recruiter/jobs" element={<JobList />} />
            <Route path="/recruiter/jobs/new" element={<JobForm />} />
            <Route path="/recruiter/jobs/:id/edit" element={<JobForm />} />
            <Route path="/recruiter/jobs/:id/applicants" element={<JobApplicants />} />
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/companies" element={<CompanyManagement />} />
            <Route path="/admin/users" element={<UserManagement />} />
          </Route>
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
