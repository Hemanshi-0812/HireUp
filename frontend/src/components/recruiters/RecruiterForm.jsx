import { Loader2, UserCog } from "lucide-react";

const initialValues = { name: "", email: "", password: "", company: "" };

const RecruiterForm = ({
  values = initialValues,
  onChange,
  onSubmit,
  companies = [],
  submitting = false,
  isEdit = false,
  onCancel,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-2">
        <UserCog className="text-primary-600" size={20} />
        <h3 className="text-lg font-semibold text-slate-800">
          {isEdit ? "Edit Recruiter" : "Add Recruiter"}
        </h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <input
            name="name"
            required
            value={values.name}
            onChange={onChange}
            placeholder="Jordan Lee"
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
            value={values.email}
            onChange={onChange}
            placeholder="jordan@company.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>

        {!isEdit && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Temporary Password *</label>
            <input
              name="password"
              type="password"
              required
              value={values.password}
              onChange={onChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Assign Company</label>
          <select
            name="company"
            value={values.company || ""}
            onChange={onChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">Unassigned</option>
            {companies.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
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
          {isEdit ? "Update Recruiter" : "Save Recruiter"}
        </button>
      </div>
    </form>
  );
};

export default RecruiterForm;