import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { resetPassword } from "../../services/authService";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword(token, password);
      setConfirmed(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "This reset link is invalid or has expired.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Reset Password</h2>

      {confirmed ? (
        <div className="rounded-2xl bg-emerald-100 p-4 text-sm text-emerald-700">
          Password updated. Redirecting you to sign in...
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl bg-red-100 p-4 text-sm text-red-700">{error}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700">New password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 bg-slate-50 text-slate-900 focus:border-primary-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Confirm password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 bg-slate-50 text-slate-900 focus:border-primary-600 focus:outline-none"
            />
          </div>
          <button
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-white hover:bg-primary-700 disabled:opacity-60"
            type="submit"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            Update password
          </button>
        </form>
      )}

      <p className="mt-5 text-sm text-slate-600">
        <Link to="/login" className="text-primary-600 font-medium">
          Back to sign in
        </Link>
      </p>
    </div>
  );
};

export default ResetPassword;