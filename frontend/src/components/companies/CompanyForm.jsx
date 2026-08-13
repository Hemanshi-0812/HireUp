import { useRef, useState } from "react";
import { Building2, Loader2, Upload } from "lucide-react";

const initialValues = {
  name: "",
  description: "",
  website: "",
  location: "",
  logo: "",
};

const CompanyForm = ({
  values = initialValues,
  onChange,
  onSubmit,
  submitting = false,
  isEdit = false,
  onCancel,
  onLogoUpload,
  logoUploading = false,
}) => {
  const fileInputRef = useRef(null);
  const [logoError, setLogoError] = useState("");

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoError("");
    if (file.size > 2 * 1024 * 1024) {
      setLogoError("Image must be under 2MB.");
      return;
    }
    onLogoUpload?.(file);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-2">
        <Building2 className="text-primary-600" size={20} />
        <h3 className="text-lg font-semibold text-slate-800">
          {isEdit ? "Edit Company" : "Add Company"}
        </h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Company Name *
          </label>
          <input
            name="name"
            required
            value={values.name}
            onChange={onChange}
            placeholder="Acme Inc."
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Location *
          </label>
          <input
            name="location"
            required
            value={values.location}
            onChange={onChange}
            placeholder="San Francisco, CA"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Website
          </label>
          <input
            name="website"
            type="url"
            value={values.website}
            onChange={onChange}
            placeholder="https://acme.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Company Logo URL (optional)
          </label>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400">
              {values.logo ? (
                <img
                  src={values.logo}
                  alt="Preview"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                  onLoad={(e) => {
                    e.target.style.display = 'block';
                    e.target.nextSibling.style.display = 'none';
                  }}
                  className="h-full w-full object-cover"
                />
              ) : null}
              <div style={{ display: values.logo ? 'none' : 'block' }}>
                <Building2 size={20} />
              </div>
            </div>
            <input
              name="logo"
              value={values.logo || ""}
              onChange={(e) => {
                setLogoError("");
                onChange(e);
              }}
              placeholder="https://example.com/logo.png"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          {logoError && <p className="mt-1 text-xs text-red-600">{logoError}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Description *
        </label>
        <textarea
          name="description"
          required
          rows={3}
          value={values.description}
          onChange={onChange}
          placeholder="What does this company do?"
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm
                     focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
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
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm
                     font-medium text-white hover:bg-primary-700 disabled:opacity-60"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {isEdit ? "Update Company" : "Save Company"}
        </button>
      </div>
    </form>
  );
};

export default CompanyForm;