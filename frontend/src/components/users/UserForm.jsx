import { Loader2, UserCircle2 } from "lucide-react";

const initialValues = { name: "", email: "", password: "", role: "Candidate", company: "" };

const UserForm = ({
  values = initialValues,
  companies = [],
  onChange,
  onSubmit,
  submitting = false,
  isEdit = false,
  onCancel,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      autoComplete="off"
      className="space-y-5 rounded-3xl bg-white p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-2">
        <UserCircle2 className="text-primary-600" size={20} />
        <h3 className="text-lg font-semibold text-slate-800">
          {isEdit ? "Edit User" : "Add User"}
        </h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <input
            name="name"
            required
            autoComplete="off"
            value={values.name}
            onChange={onChange}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
          <input
            name="email"
            type="text"
            inputMode="email"
            pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
            title="Enter a valid email address (e.g. name@example.com)"
            required
            disabled={isEdit}
            autoComplete="off"
            value={values.email}
            onChange={onChange}
            placeholder="alex@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>

        {!isEdit && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password *</label>
            <input
              name="password"
              type="password"
              required
              autoComplete="new-password"
              value={values.password}
              onChange={onChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
          <select
            name="role"
            value={values.role}
            onChange={onChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            {["Candidate", "Recruiter", "Admin"].map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {values.role === "Recruiter" && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Company *</label>
            <select
              name="company"
              required
              value={values.company || ""}
              onChange={onChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="" disabled>Select a company</option>
              {companies.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-60"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {isEdit ? "Update User" : "Save User"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;