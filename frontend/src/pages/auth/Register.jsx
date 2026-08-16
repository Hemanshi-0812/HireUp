import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
<<<<<<< HEAD
    const [role, setRole] = useState('Recruiter');
    const [error, setError] = useState('');
    const [pendingNotice, setPendingNotice] = useState('');
=======
    const [role, setRole] = useState('Candidate');
    const [error, setError] = useState('');
>>>>>>> origin/vedi
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
<<<<<<< HEAD
        setError('');
        setPendingNotice('');
        try {
            const res = await api.post('/auth/register', { name, email, password, role });
            if (res.data.requiresApproval) {
                setPendingNotice(res.data.message || 'Registration submitted! Your recruiter request has been sent to the Administrator for approval.');
            } else {
                login(res.data);
                navigate(`/${res.data.role.toLowerCase()}-dashboard`);
            }
=======
        try {
            const res = await api.post('/auth/register', { name, email, password, role });
            login(res.data);
            navigate(`/${res.data.role.toLowerCase()}-dashboard`);
>>>>>>> origin/vedi
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
<<<<<<< HEAD
        <div className="max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-center mb-2 dark:text-white">
                {role === 'Recruiter' ? 'Recruiter Sign Up' : 'Create Candidate Account'}
            </h3>
            <p className="text-center text-sm text-slate-500 mb-6 dark:text-slate-400">
                {role === 'Recruiter' 
                    ? 'Register as a Recruiter. Your request will be sent to Admin for approval.' 
                    : 'Join HireUp to search and apply for top tech jobs.'}
            </p>

            {/* Account Type Selector (No Admin option) */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg mb-6">
                <button
                    type="button"
                    onClick={() => setRole('Recruiter')}
                    className={`flex-1 py-2 text-sm font-semibold rounded-md transition ${
                        role === 'Recruiter'
                            ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-blue-400'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                >
                    🏢 Recruiter
                </button>
                <button
                    type="button"
                    onClick={() => setRole('Candidate')}
                    className={`flex-1 py-2 text-sm font-semibold rounded-md transition ${
                        role === 'Candidate'
                            ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-blue-400'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                >
                    👤 Candidate
                </button>
            </div>

            {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-lg mb-4 text-sm">
                    {error}
                </div>
            )}
            
            {pendingNotice ? (
                <div className="bg-amber-50 border border-amber-300 text-amber-900 p-5 rounded-xl mb-6 text-sm shadow-sm">
                    <div className="font-bold text-base mb-2 flex items-center gap-2 text-amber-800">
                        <span>⏳ Registration Submitted (Pending Approval)</span>
                    </div>
                    <p className="mb-3 text-slate-700">{pendingNotice}</p>
                    <div className="bg-amber-100/70 p-3 rounded-lg text-xs text-amber-900 mb-4">
                        ℹ️ <strong>What happens next?</strong> An Administrator will review your recruiter account details. Once approved by the Admin, you will be authorized to sign in.
                    </div>
                    <div>
                        <Link 
                            to="/login" 
                            className="inline-block w-full text-center bg-amber-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-amber-700 transition"
                        >
                            Go to Sign In Page
                        </Link>
                    </div>
                </div>
            ) : (
                <>
                    {role === 'Recruiter' && (
                        <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-lg text-xs mb-5 flex items-start gap-2">
                            <span>🛡️</span>
                            <span>
                                <strong>Admin Approval Required:</strong> Submitting this form sends a recruiter approval request to the Administrator.
                            </span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Full Name
                            </label>
                            <input 
                                type="text" 
                                required 
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            />
                        </div>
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

                        <button 
                            type="submit" 
                            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 font-semibold transition mt-2"
                        >
                            {role === 'Recruiter' ? 'Submit Recruiter Registration' : 'Register Candidate'}
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                        Already registered? <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">Sign in here</Link>
                    </div>
                </>
            )}
=======
        <div>
            <h3 className="text-2xl font-bold text-center mb-6 dark:text-white">Create your account</h3>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                    <input 
                        type="text" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                </div>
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
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">I am a...</label>
                    <select 
                        value={role} 
                        onChange={(e) => setRole(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    >
                        <option value="Candidate">Candidate</option>
                        <option value="Recruiter">Recruiter</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                    Sign up
                </button>
            </form>
            <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                Already have an account? <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">Sign in</Link>
            </div>
>>>>>>> origin/vedi
        </div>
    );
};

export default Register;
