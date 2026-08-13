import { useEffect, useMemo, useState } from "react";
import { Building2, UserPlus } from "lucide-react";
import {
  getCompanies,
  getCompanyRecruiters,
  createCompany,
  updateCompany,
  deleteCompany,
  uploadCompanyLogo,
} from "../../services/companyService";
import CompanyTable from "../../components/companies/CompanyTable";
import CompanyForm from "../../components/companies/CompanyForm";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loader from "../../components/common/Loader";
import UserForm from "../../components/users/UserForm";
import { Mail, UserCircle2 } from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  website: "",
  location: "",
  logo: "",
};

const CompanyManagement = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [formValues, setFormValues] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);

  const [recruitersModalOpen, setRecruitersModalOpen] = useState(false);
  const [selectedCompanyRecruiters, setSelectedCompanyRecruiters] = useState([]);
  const [loadingRecruiters, setLoadingRecruiters] = useState(false);
  const [activeCompanyForRecruiters, setActiveCompanyForRecruiters] = useState(null);

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await getCompanies();
      setCompanies(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const lower = query.toLowerCase();
      return (
        !query ||
        company.name?.toLowerCase().includes(lower) ||
        company.location?.toLowerCase().includes(lower) ||
        company.website?.toLowerCase().includes(lower)
      );
    });
  }, [companies, query]);

  const openCreate = () => {
    setEditingCompany(null);
    setFormValues(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (company) => {
    setEditingCompany(company);
    setFormValues({
      name: company.name || "",
      description: company.description || "",
      website: company.website || "",
      location: company.location || "",
      logo: company.logo || "",
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingCompany) {
        await updateCompany(editingCompany._id, formValues);
      } else {
        await createCompany(formValues);
      }
      setModalOpen(false);
      fetchCompanies();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (company) => {
    if (!window.confirm(`Delete ${company.name}? This cannot be undone.`)) return;
    try {
      await deleteCompany(company._id);
      setCompanies((prev) => prev.filter((item) => item._id !== company._id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete company");
    }
  };

  const handleLogoUpload = async (file) => {
    if (!editingCompany) return;
    setLogoUploading(true);
    try {
      const res = await uploadCompanyLogo(editingCompany._id, file);
      setFormValues((prev) => ({ ...prev, logo: res.data.logo }));
      setCompanies((prev) =>
        prev.map((company) =>
          company._id === editingCompany._id
            ? { ...company, logo: res.data.logo }
            : company
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to upload logo");
    } finally {
      setLogoUploading(false);
    }
  };

  const handleViewRecruiters = async (company) => {
    setActiveCompanyForRecruiters(company);
    setRecruitersModalOpen(true);
    setLoadingRecruiters(true);
    try {
      const res = await getCompanyRecruiters(company._id);
      setSelectedCompanyRecruiters(res.data || []);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load recruiters");
    } finally {
      setLoadingRecruiters(false);
    }
  };

  const handleRecruiterClick = (recruiter) => {
    setEditingUser(recruiter);
    setUserModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Company Management</h1>
          <p className="text-sm text-slate-500">{companies.length} companies found</p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          <UserPlus size={16} /> Add Company
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search companies..." onSearch={setQuery} />
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>}

      {loading ? (
        <Loader />
      ) : (
        <CompanyTable
          companies={filteredCompanies}
          loading={loading}
          onEdit={openEdit}
          onDelete={handleDelete}
          onViewRecruiters={handleViewRecruiters}
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <CompanyForm
          values={formValues}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitting={submitting}
          isEdit={!!editingCompany}
          onCancel={() => setModalOpen(false)}
          onLogoUpload={handleLogoUpload}
          logoUploading={logoUploading}
        />
      </Modal>

      <Modal open={recruitersModalOpen} onClose={() => setRecruitersModalOpen(false)}>
        <div className="p-6 bg-white rounded-3xl">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Recruiters for {activeCompanyForRecruiters?.name}
          </h3>
          {loadingRecruiters ? (
            <div className="py-8 text-center text-sm text-slate-500">Loading recruiters...</div>
          ) : selectedCompanyRecruiters.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">No recruiters found for this company.</div>
          ) : (
            <div className="space-y-3">
              {selectedCompanyRecruiters.map((recruiter) => (
                <button
                  key={recruiter._id}
                  onClick={() => handleRecruiterClick(recruiter)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-primary-200 hover:bg-primary-50 transition-colors text-left"
                >
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                    <UserCircle2 size={24} />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{recruiter.name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <Mail size={12} />
                      {recruiter.email}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setRecruitersModalOpen(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={userModalOpen} onClose={() => setUserModalOpen(false)}>
        {editingUser && (
          <UserForm
            values={{
              name: editingUser.name,
              email: editingUser.email,
              role: editingUser.role,
              company: editingUser.company || "",
            }}
            companies={companies}
            isEdit={true}
            onCancel={() => setUserModalOpen(false)}
            onSubmit={(e) => {
              e.preventDefault();
              setUserModalOpen(false);
              alert("Editing user from company page is view-only in this context.");
            }}
          />
        )}
      </Modal>
    </div>
  );
};

export default CompanyManagement;
