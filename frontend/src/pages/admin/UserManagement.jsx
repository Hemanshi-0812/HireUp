import { useEffect, useMemo, useState } from "react";
import { UserPlus } from "lucide-react";
import { getUsers, deleteUser, createUser, updateUser } from "../../services/userService";
import UserTable from "../../components/users/UserTable";
import UserForm from "../../components/users/UserForm";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loader from "../../components/common/Loader";
import { getCompanies } from "../../services/companyService";

const roles = ["All", "Candidate", "Recruiter", "Admin"];
const emptyForm = { name: "", email: "", password: "", role: "Candidate", company: "" };

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formValues, setFormValues] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = async (role = "All") => {
    try {
      setLoading(true);
      const params = role !== "All" ? { role } : undefined;
      const res = await getUsers(params);
      setUsers(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(roleFilter);
  }, [roleFilter]);

  useEffect(() => {
    const fetchCompaniesList = async () => {
      try {
        const res = await getCompanies();
        setCompanies(res.data || []);
      } catch (err) {}
    };
    fetchCompaniesList();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesQuery =
        !query ||
        u.name?.toLowerCase().includes(query.toLowerCase()) ||
        u.email?.toLowerCase().includes(query.toLowerCase());
      return matchesRole && matchesQuery;
    });
  }, [users, roleFilter, query]);

  const openCreate = () => {
    setEditingUser(null);
    setFormValues(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setFormValues({ name: user.name, email: user.email, password: "", role: user.role, company: user.company || "" });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingUser) {
        await updateUser(editingUser._id, formValues);
      } else {
        await createUser(formValues);
      }
      setModalOpen(false);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete ${user.name}? This can't be undone.`)) return;
    try {
      await deleteUser(user._id);
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500">{users.length} total users</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          <UserPlus size={16} /> Add User
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search by name or email..." onSearch={setQuery} />
        <div className="flex gap-2">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                roleFilter === r
                  ? "bg-primary-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>}

      <UserTable users={filteredUsers} loading={loading} onEdit={openEdit} onDelete={handleDelete} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <UserForm
          values={formValues}
          companies={companies}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitting={submitting}
          isEdit={!!editingUser}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default UserManagement;