import { useState } from 'react';
import { Shield, Briefcase, GraduationCap, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { login, register, saveAuthSession } from '@/features/auth/authApi';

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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-indigo-100 selection:text-indigo-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <span className="font-extrabold text-3xl tracking-tight text-slate-900 dark:text-white">HireUp</span>
        </Link>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {isLogin ? 'Sign in to your account' : 'Create your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
          {isLogin ? 'New here? ' : 'Already have an account? '}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
          >
            {isLogin ? 'Create an account' : 'Sign in'}
          </button>
        </p>

        {/* Secret Admin Link */}
        <div className="mt-8 text-center">
          <Link to="/admin/login" className="text-xs text-slate-300 hover:text-slate-500 dark:text-slate-700 dark:hover:text-slate-500 transition-colors">
            Admin Portal
          </Link>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-xl shadow-slate-200/50 dark:shadow-none sm:rounded-3xl sm:px-10 border border-slate-200 dark:border-slate-800">
          <form className="space-y-6" onSubmit={handleAuth}>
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

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white dark:bg-slate-900 px-6 text-slate-500 dark:text-slate-400">or</span>
              </div>
            </div>

            <div className="mt-6">
              <Button variant="outline" type="button" className="w-full rounded-xl h-11 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                <svg className="w-5 h-5 mr-2" aria-hidden="true" viewBox="0 0 24 24">
                  <path
                    d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
                    fill="#EA4335"
                  />
                  <path
                    d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                    fill="#34A853"
                  />
                </svg>
                <span className="text-slate-700 dark:text-slate-300 font-medium">Continue with Google</span>
              </Button>
            </div>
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
