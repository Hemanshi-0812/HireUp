import { useState } from "react";
import { Briefcase, Loader2, X } from "lucide-react";

const initialValues = {
  title: "",
  description: "",
  requirements: [],
  company: "",
  status: "Open",
  location: "",
  type: "Full-time",
  salaryRange: { min: "", max: "", currency: "USD" },
};

const JobForm = ({
  values = initialValues,
  onChange,
  onSubmit,
  companies = [],
  submitting = false,
  isEdit = false,
  onCancel,
}) => {
  const [reqInput, setReqInput] = useState("");

  const addRequirement = (e) => {
    e.preventDefault();
    const trimmed = reqInput.trim();
    if (!trimmed) return;
    onChange({
      target: { name: "requirements", value: [...(values.requirements || []), trimmed] },
    });
    setReqInput("");
  };

  const removeRequirement = (idx) => {
    onChange({
      target: {
        name: "requirements",
        value: values.requirements.filter((_, i) => i !== idx),
      },
    });
  };

  const handleSalaryChange = (field) => (e) => {
    onChange({
      target: {
        name: "salaryRange",
        value: { ...values.salaryRange, [field]: e.target.value },
      },
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-2">
        <Briefcase className="text-primary-600" size={20} />
        <h3 className="text-lg font-semibold text-slate-800">
          {isEdit ? "Edit Job" : "Post a New Job"}
        </h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Title *</label>
          <input
            name="title"
            required
            value={values.title}
            onChange={onChange}
            placeholder="Senior Backend Engineer"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Company *</label>
          <select
            name="company"
            required
            value={values.company}
            onChange={onChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">Select company</option>
            {companies.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
          <input
            name="location"
            value={values.location}
            onChange={onChange}
            placeholder="Remote / New York, NY"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Type</label>
          <select
            name="type"
            value={values.type}
            onChange={onChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            {["Full-time", "Part-time", "Contract", "Internship"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
          <select
            name="status"
            value={values.status}
            onChange={onChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            {["Open", "Closed", "Draft"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Salary Range</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={values.salaryRange?.min || ""}
              onChange={handleSalaryChange("min")}
              placeholder="Min"
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="number"
              value={values.salaryRange?.max || ""}
              onChange={handleSalaryChange("max")}
              placeholder="Max"
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
        <textarea
          name="description"
          required
          rows={4}
          value={values.description}
          onChange={onChange}
          placeholder="Role responsibilities, team, day-to-day..."
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Requirements</label>
        <div className="flex gap-2 mb-2">
          <input
            value={reqInput}
            onChange={(e) => setReqInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addRequirement(e)}
            placeholder="e.g. 3+ years Node.js — press Enter"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="button"
            onClick={addRequirement}
            className="rounded-xl px-4 py-2.5 text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(values.requirements || []).map((req, idx) => (
            <span
              key={idx}
              className="flex items-center gap-1 bg-primary-50 text-primary-700 text-xs px-3 py-1.5 rounded-full"
            >
              {req}
              <button type="button" onClick={() => removeRequirement(idx)}>
                <X size={12} />
              </button>
            </span>
          ))}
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
          {isEdit ? "Update Job" : "Post Job"}
        </button>
      </div>
    </form>
  );
};

export default JobForm;