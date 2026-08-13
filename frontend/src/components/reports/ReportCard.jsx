import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

const ReportCard = ({ title, value, period = "This month", change, icon: Icon }) => {
  const trendIcon =
    change > 0 ? (
      <ArrowUpRight size={14} className="text-emerald-600" />
    ) : change < 0 ? (
      <ArrowDownRight size={14} className="text-red-600" />
    ) : (
      <Minus size={14} className="text-slate-400" />
    );

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="text-3xl font-semibold text-slate-900 mt-2">{value}</p>
        </div>
        {Icon && (
          <div className="rounded-xl bg-primary-50 p-2.5 text-primary-600">
            <Icon size={18} />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-4 text-xs">
        {typeof change === "number" && (
          <span className="flex items-center gap-0.5 font-medium">
            {trendIcon}
            {Math.abs(change)}%
          </span>
        )}
        <span className="text-slate-400">{period}</span>
      </div>
    </div>
  );
};

export default ReportCard;