import { TrendingDown, TrendingUp } from "lucide-react";

const StatisticsCard = ({ label, number, icon: Icon, trend }) => (
  <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-primary-700 p-6 text-white shadow-lg">
    <div className="flex items-start justify-between">
      <h3 className="text-sm uppercase tracking-wide text-primary-100">{label}</h3>
      {Icon && (
        <div className="rounded-xl bg-white/15 p-2">
          <Icon size={18} />
        </div>
      )}
    </div>
    <p className="mt-4 text-3xl font-bold">{number}</p>

    {typeof trend === "number" && (
      <div
        className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
          trend >= 0 ? "text-emerald-200" : "text-red-200"
        }`}
      >
        {trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {Math.abs(trend)}% vs last week
      </div>
    )}
  </div>
);

export default StatisticsCard;