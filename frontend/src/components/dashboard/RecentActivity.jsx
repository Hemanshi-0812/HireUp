import { AlertTriangle, Bell, CheckCircle2, Info } from "lucide-react";

const typeConfig = {
  Success: { icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
  Warning: { icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
  Alert: { icon: Bell, color: "text-red-600 bg-red-50" },
  Info: { icon: Info, color: "text-blue-600 bg-blue-50" },
};

const timeAgo = (date) => {
  const diff = (Date.now() - new Date(date).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const RecentActivity = ({ items = [], loading }) => (
  <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
    <h3 className="text-lg font-semibold mb-4 text-slate-800">Recent Activity</h3>

    {loading ? (
      <ul className="space-y-3">
        {[1, 2, 3].map((i) => (
          <li key={i} className="h-10 rounded-lg bg-slate-100 animate-pulse" />
        ))}
      </ul>
    ) : !items.length ? (
      <p className="text-sm text-slate-400">No activity yet.</p>
    ) : (
      <ul className="space-y-1">
        {items.map((item, index) => {
          const { icon: Icon, color } = typeConfig[item.type] || typeConfig.Info;
          return (
            <li
              key={item._id || index}
              className="flex items-start gap-3 py-2.5 border-b border-slate-50 last:border-0"
            >
              <div className={`rounded-lg p-2 shrink-0 ${color}`}>
                <Icon size={15} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-700 truncate">{item.message}</p>
                <span className="text-xs text-slate-400">
                  {item.createdAt ? timeAgo(item.createdAt) : ""}
                </span>
              </div>
              {!item.read && (
                <span className="h-2 w-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />
              )}
            </li>
          );
        })}
      </ul>
    )}
  </div>
);

export default RecentActivity;