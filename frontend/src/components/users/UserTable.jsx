import { Ban, Mail, Pencil, Trash2, UserCircle2 } from "lucide-react";

const roleStyles = {
  Admin: "bg-purple-50 text-purple-700",
  Recruiter: "bg-blue-50 text-blue-700",
  Candidate: "bg-slate-100 text-slate-600",
};

const UserTable = ({ users = [], loading, onEdit, onDelete, onToggleActive }) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400 shadow-sm">
        Loading users...
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
        No users found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-500">User</th>
            <th className="px-4 py-3 font-medium text-slate-500">Email</th>
            <th className="px-4 py-3 font-medium text-slate-500">Role</th>
            <th className="px-4 py-3 font-medium text-slate-500">Joined</th>
            <th className="px-4 py-3 font-medium text-slate-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user) => (
            <tr key={user._id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <UserCircle2 size={20} />
                  </div>
                  <span className="font-medium text-slate-900">{user.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Mail size={13} className="text-slate-400" />
                  {user.email}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    roleStyles[user.role] || roleStyles.Candidate
                  }`}
                >
                  {user.role}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-500">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  {onToggleActive && (
                    <button
                      onClick={() => onToggleActive(user)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                      aria-label="Suspend user"
                      title="Suspend / reactivate"
                    >
                      <Ban size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => onEdit?.(user)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary-600"
                    aria-label="Edit user"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => onDelete?.(user)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete user"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;