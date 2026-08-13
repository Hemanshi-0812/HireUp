import { useEffect, useState } from "react";
import { AlertTriangle, Bell, CheckCircle2, Info, CheckCheck } from "lucide-react";
import { getNotifications, markAsRead } from "../../services/notificationService";
import Loader from "../../components/common/Loader";

const typeConfig = {
  Success: { icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
  Warning: { icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
  Alert: { icon: Bell, color: "text-red-600 bg-red-50" },
  Info: { icon: Info, color: "text-blue-600 bg-blue-50" },
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = () => {
    getNotifications()
      .then((res) => setNotifications(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load notifications"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await markAsRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
    } catch {
      // fail silently, list will just stay unread
    }
  };

  const handleMarkAll = async () => {
    const unread = notifications.filter((n) => !n.read);
    await Promise.all(unread.map((n) => markAsRead(n._id).catch(() => {})));
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  if (loading) return <Loader fullScreen={false} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500">
            {notifications.filter((n) => !n.read).length} unread
          </p>
        </div>
        <button
          onClick={handleMarkAll}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <CheckCheck size={16} /> Mark all as read
        </button>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-2xl p-4">{error}</p>}

      <div className="rounded-3xl bg-white shadow-sm border border-slate-100 divide-y divide-slate-50">
        {!notifications.length ? (
          <p className="p-10 text-center text-sm text-slate-400">No notifications yet.</p>
        ) : (
          notifications.map((n) => {
            const { icon: Icon, color } = typeConfig[n.type] || typeConfig.Info;
            return (
              <button
                key={n._id}
                onClick={() => !n.read && handleMarkRead(n._id)}
                className={`w-full flex items-start gap-3 px-6 py-4 text-left hover:bg-slate-50 ${
                  !n.read ? "bg-primary-50/40" : ""
                }`}
              >
                <div className={`rounded-lg p-2 shrink-0 ${color}`}>
                  <Icon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-700">{n.message}</p>
                  <span className="text-xs text-slate-400">
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
                {!n.read && <span className="h-2 w-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />}
              </button>
            );
          })
        )}
      </div>

      <p className="text-xs text-slate-400">
        Showing the {notifications.length} most recent notifications (backend caps this list at 20).
      </p>
    </div>
  );
};

export default Notifications;