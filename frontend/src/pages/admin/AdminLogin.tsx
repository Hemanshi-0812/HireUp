import { useState } from 'react';
import { Shield, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { adminLogin } from '@/features/admin/adminApi';

export default function AdminLogin() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    try {
      const admin = await adminLogin(email, password);
      localStorage.setItem('adminAuth', JSON.stringify(admin));
      navigate('/admin/dashboard');
    } catch (err: any) {
      alert("ERROR THROWN: " + err.message + "\nStack: " + err.stack);
      setError(err.message || 'Admin authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <span className="font-extrabold text-3xl tracking-tight text-white">HireUp Admin</span>
        </Link>
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">
          Restricted Access
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Admin portal login
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-slate-800 py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-slate-700">
          <form className="space-y-6" onSubmit={handleAuth}>
            {error && (
              <div className="rounded-xl border border-red-900 bg-red-950 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-200">
                Admin Email
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="block w-full rounded-xl border-0 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 bg-slate-900"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-200">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="block w-full rounded-xl border-0 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 bg-slate-900"
                />
              </div>
            </div>

            <div>
              <Button type="submit" disabled={loading} className="w-full rounded-xl h-11 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold">
                {loading ? 'Authenticating...' : 'Sign in to Dashboard'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
