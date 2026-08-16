import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
<<<<<<< HEAD
    const [isPending, setIsPending] = useState(false);
=======
>>>>>>> origin/vedi
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
<<<<<<< HEAD
        setError('');
        setIsPending(false);
=======
>>>>>>> origin/vedi
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data);
            navigate(`/${res.data.role.toLowerCase()}-dashboard`);
        } catch (err) {
<<<<<<< HEAD
            if (err.response?.status === 403 && (err.response?.data?.status === 'Pending' || err.response?.data?.message?.includes('pending'))) {
                setIsPending(true);
                setError(err.response?.data?.message || 'Your recruiter account request is pending Admin approval.');
            } else {
                setError(err.response?.data?.message || 'Login failed. Please verify your credentials.');
            }
=======
            setError(err.response?.data?.message || 'Login failed');
>>>>>>> origin/vedi
        }
    };

    return (
<<<<<<< HEAD
        <div className="max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-center mb-2 dark:text-white">Sign In to HireUp</h3>
            <p className="text-center text-sm text-slate-500 mb-6 dark:text-slate-400">
                Access your Recruiter Dashboard or Candidate Profile
            </p>

            {error && (
                <div className={`p-4 rounded-xl mb-6 text-sm ${
                    isPending 
                        ? 'bg-amber-50 border border-amber-300 text-amber-900 shadow-sm' 
                        : 'bg-rose-50 border border-rose-300 text-rose-800'
                }`}>
                    <div className="font-bold flex items-center gap-2 mb-1 text-base">
                        {isPending ? '⏳ Recruiter Account Pending Approval' : '⚠️ Login Failed'}
                    </div>
                    <p className="mt-1">{error}</p>
                    {isPending && (
                        <div className="mt-3 text-xs bg-amber-100/70 p-2.5 rounded text-amber-900">
                            ℹ️ When you register as a Recruiter, your request is sent to the Admin. Once accepted by the Admin, you can sign in to the portal.
                        </div>
                    )}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Email address
                    </label>
                    <input 
                        type="email" 
                        required 
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Password
                    </label>
                    <input 
                        type="password" 
                        required 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Recruiter or Candidate account</span>
                    <Link to="/forgot-password" className="font-medium text-primary-600 hover:text-primary-500">
                        Forgot password?
                    </Link>
                </div>

                <button 
                    type="submit" 
                    className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 font-semibold transition"
                >
                    Sign In
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                Need a recruiter or candidate account?{' '}
                <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
                    Sign up here
                </Link>
=======
        <div>
            <h3 className="text-2xl font-bold text-center mb-6 dark:text-white">Sign in to your account</h3>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email address</label>
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                    <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <Link to="/forgot-password" className="font-medium text-primary-600 hover:text-primary-500">Forgot your password?</Link>
                    </div>
                </div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                    Sign in
                </button>
            </form>
            <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                Don't have an account? <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">Sign up</Link>
>>>>>>> origin/vedi
            </div>
        </div>
    );
};

export default Login;
