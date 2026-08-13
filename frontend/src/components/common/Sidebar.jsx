import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  Bell,
  Wrench,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Companies", path: "/admin/companies", icon: Building2 },
  { name: "Jobs", path: "/admin/jobs", icon: ClipboardList },
  { name: "Skills", path: "/admin/skills", icon: Wrench },
  { name: "Reports", path: "/admin/reports", icon: FileText },
  { name: "Notifications", path: "/admin/notifications", icon: Bell },
];

const Sidebar = ({ open = true, onClose }) => {
  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed z-40 top-0 left-0 h-screen w-64 bg-gray-900 text-gray-100 flex flex-col
        transform transition-transform duration-200 lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center px-6 border-b border-gray-800 shrink-0">
          <h2 className="text-xl font-bold tracking-tight">
            Talent<span className="text-primary-500">Bridge</span>
          </h2>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {menu.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${
                  isActive
                    ? "bg-primary-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-6 py-4 border-t border-gray-800 text-xs text-gray-500 shrink-0">
          © {new Date().getFullYear()} TalentBridge
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
