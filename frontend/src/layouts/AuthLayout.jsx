import { Outlet, Link } from "react-router-dom";

const AuthLayout = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white shadow-lg rounded-3xl p-8 border border-slate-100">
      <div className="text-center mb-6">
        <Link to="/" className="text-3xl font-bold text-primary-600">
          HireUp
        </Link>
        <p className="text-sm text-slate-400 mt-1">Admin & Recruitment Portal</p>
      </div>
      <Outlet />
    </div>
  </div>
);

export default AuthLayout;