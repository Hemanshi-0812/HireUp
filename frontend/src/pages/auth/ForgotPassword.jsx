import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { requestPasswordReset } from "../../services/authService";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Forgot Password</h2>

      {sent ? (
        <div className="rounded-2xl bg-emerald-100 p-4 text-sm text-emerald-700">
          If an account exists for that email, we've sent a reset link.
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl bg-red-100 p-4 text-sm text-red-700">{error}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            Send reset link
          </button>
        </form>
      )}

      <p className="mt-5 text-sm text-slate-600">
        Remembered it?{" "}
        <Link to="/login" className="text-primary-600 font-medium">
          Back to sign in
        </Link>
      </p>
    </div>
  );
};

export default ForgotPassword;