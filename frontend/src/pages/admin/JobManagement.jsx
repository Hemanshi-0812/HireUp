import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { getJobs, createJob, updateJob, deleteJob } from "../../services/jobService";
import { getCompanies } from "../../services/companyService";
import JobTable from "../../components/jobs/JobTable";
import JobForm from "../../components/jobs/JobForm";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";

const statuses = ["All", "Open", "Closed", "Draft"];
const emptyForm = {
  title: "",
  description: "",
  requirements: [],
  company: "",
  status: "Open",
  location: "",
  type: "Full-time",
  salaryRange: { min: "", max: "", currency: "USD" },
};

const JobManagement = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formValues, setFormValues] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [jobsRes, companiesRes] = await Promise.all([getJobs(), getCompanies()]);
      setJobs(jobsRes.data);
      setCompanies(companiesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const filtered = useMemo(
    () =>
      jobs.filter((j) => {
        const matchesStatus = statusFilter === "All" || j.status === statusFilter;
        const matchesQuery =
          !query ||
          j.title?.toLowerCase().includes(query.toLowerCase()) ||
          j.company?.name?.toLowerCase().includes(query.toLowerCase());
        return matchesStatus && matchesQuery;
      }),
    [jobs, statusFilter, query]
  );

  const openCreate = () => {
    setEditing(null);
    setFormValues(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (job) => {
    setEditing(job);
    setFormValues({
      title: job.title,
      description: job.description,
      requirements: job.requirements || [],
      company: job.company?._id || job.company || "",
      status: job.status,
      location: job.location || "",
      type: job.type,
      salaryRange: job.salaryRange || { min: "", max: "", currency: "USD" },
    });
    setModalOpen(true);
  };

  const handleChange = (e) =>
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editing) await updateJob(editing._id, formValues);
      else await createJob(formValues);
      setModalOpen(false);
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (job) => {
    if (!window.confirm(`Delete "${job.title}"?`)) return;
    try {
      await deleteJob(job._id);
      setJobs((prev) => prev.filter((j) => j._id !== job._id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete job");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job Management</h1>
          <p className="text-sm text-slate-500">{jobs.length} jobs posted</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          <Plus size={16} /> Post Job
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search by title or company..." onSearch={setQuery} />
        <div className="flex gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                statusFilter === s
                  ? "bg-primary-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>}

      <JobTable jobs={filtered} loading={loading} onEdit={openEdit} onDelete={handleDelete} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="max-w-2xl">
        <JobForm
          values={formValues}
          onChange={handleChange}
          onSubmit={handleSubmit}
          companies={companies}
          submitting={submitting}
          isEdit={!!editing}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default JobManagement;