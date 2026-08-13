const DashboardCard = ({ title, value, icon: Icon, loading }) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm text-slate-500 uppercase tracking-wide">{title}</span>
      {Icon && (
        <div className="rounded-lg bg-primary-50 p-2 text-primary-600">
          <Icon size={16} />
        </div>
      )}
    </div>

    {loading ? (
      <div className="h-8 w-20 rounded bg-slate-100 animate-pulse" />
    ) : (
      <div className="text-3xl font-semibold text-slate-900">{value}</div>
    )}
  </div>
);

export default DashboardCard;