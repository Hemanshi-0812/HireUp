import { useState } from 'react';
import { Shield, Briefcase, GraduationCap, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { login, register, saveAuthSession } from '@/features/auth/authApi';
import bgImage from '@/assets/bg.jpg';

type Role = 'Company' | 'Candidate';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('Candidate');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');

    try {
      let user;
      if (isLogin) {
        user = await login(email, password);
      } else {
        const name = String(formData.get('name') || '');
        user = await register({ name, email, password, role });
      }

      saveAuthSession(user);

      if ((user.role as string) === 'Company' || user.role === 'Recruiter') navigate('/recruiter/dashboard');
      else navigate('/candidate/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-indigo-100 selection:text-indigo-900"
      style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
    >
      <div className="sm:ml-[60%] sm:w-full sm:max-w-[480px]">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-xl shadow-slate-200/50 dark:shadow-none sm:rounded-3xl sm:px-10 border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <Link to="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <span className="font-extrabold text-3xl tracking-tight text-slate-900 dark:text-white">HireUp</span>
          </Link>
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isLogin ? 'Sign in to your account' : 'Create your account'}
          </h2>
          <p className="mt-2 mb-8 text-center text-sm text-slate-600 dark:text-slate-400">
            {isLogin ? 'New here? ' : 'Already have an account? '}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
            >
              {isLogin ? 'Create an account' : 'Sign in'}
            </button>
          </p>

          <form className="space-y-6 w-full" onSubmit={handleAuth}>
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                {error}
              </div>
            )}
            
            {!isLogin && (
              <>
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-slate-900 dark:text-slate-200">I am a...</label>
                  <div className="grid grid-cols-2 gap-3">
                    <RoleButton 
                      selected={role === 'Company'} 
                      onClick={() => setRole('Company')}
                      icon={<Briefcase className="w-5 h-5 mb-1" />}
                      label="Employer"
                    />
                    <RoleButton 
                      selected={role === 'Candidate'} 
                      onClick={() => setRole('Candidate')}
                      icon={<GraduationCap className="w-5 h-5 mb-1" />}
                      label="Candidate"
                    />
                  </div>
                </div>

                {role === 'Company' ? (
                  <div className="text-center py-6">
                    <Briefcase className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Employers Portal</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                      Companies must request access to join HireUp. Please visit our dedicated employer portal.
                    </p>
                    <Link to="/recruiter/request-access">
                      <Button type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl">
                        Request Company Access
                      </Button>
                    </Link>
                    <p className="mt-4 text-sm text-slate-500">
                      Already approved? <Link to="/recruiter/login" className="text-indigo-600 font-medium hover:underline">Login here</Link>
                    </p>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-900 dark:text-slate-200">
                      Full name
                    </label>
                    <div className="mt-2">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-slate-950"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Show message for employers on login screen */}
            {isLogin && (
              <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-4 rounded-xl text-sm mb-6 text-indigo-800 dark:text-indigo-300">
                <strong>Are you an Employer?</strong> Companies have a dedicated portal. <Link to="/recruiter/login" className="font-bold underline hover:text-indigo-600 dark:hover:text-indigo-400">Login to the Recruiter Portal</Link>
              </div>
            )}

            {/* Only show rest of the form if it's Login or (Register AND Candidate) */}
            {(isLogin || (!isLogin && role === 'Candidate')) && (
              <>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-900 dark:text-slate-200">
                    Email address
                  </label>
                  <div className="mt-2">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-slate-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-slate-900 dark:text-slate-200">
                    Password
                  </label>
                  <div className="mt-2">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete={isLogin ? "current-password" : "new-password"}
                      required
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-slate-950"
                    />
                  </div>
                </div>

                {!isLogin && role === 'Candidate' && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="college" className="block text-sm font-medium text-slate-900 dark:text-slate-200">College / University</label>
                        <input type="text" id="college" className="mt-2 block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm dark:bg-slate-950" />
                      </div>
                      <div>
                        <label htmlFor="gradYear" className="block text-sm font-medium text-slate-900 dark:text-slate-200">Graduation Year</label>
                        <input type="number" id="gradYear" min="2000" max="2030" className="mt-2 block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm dark:bg-slate-950" />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Submit Button */}
            {(isLogin || (!isLogin && role === 'Candidate')) && (
              <div>
                <Button type="submit" disabled={loading} className="w-full rounded-xl h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                  {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
                </Button>
              </div>
            )}
          </form>

          {/* Secret Admin Link */}
          <div className="mt-6 text-center w-full">
            <Link to="/admin/login" className="text-xs text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleButton({ selected, onClick, icon, label }: { selected: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center py-3 px-2 rounded-xl border-2 transition-all",
        selected 
          ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-500 dark:text-indigo-300"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-800/50"
      )}
    >
      {icon}
      <span className="text-xs font-semibold mt-1">{label}</span>
    </button>
  );
}
