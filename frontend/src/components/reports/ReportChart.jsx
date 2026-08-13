const ReportChart = ({ title, data = [], color = "#2563eb" }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  const width = 640;
  const height = 240;
  const padding = 32;
  const barGap = 12;
  const barWidth =
    data.length > 0
      ? (width - padding * 2 - barGap * (data.length - 1)) / data.length
      : 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>

      {!data.length ? (
        <p className="text-sm text-slate-400 py-10 text-center">No data for this period.</p>
      ) : (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56">
          {data.map((d, i) => {
            const barHeight = ((height - padding * 2) * d.value) / max;
            const x = padding + i * (barWidth + barGap);
            const y = height - padding - barHeight;
            return (
              <g key={d.label}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={6}
                  fill={color}
                  opacity={0.85}
                >
                  <title>{`${d.label}: ${d.value}`}</title>
                </rect>
                <text
                  x={x + barWidth / 2}
                  y={height - padding + 16}
                  textAnchor="middle"
                  className="fill-slate-400"
                  fontSize="10"
                >
                  {d.label}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-slate-700"
                  fontSize="11"
                  fontWeight="600"
                >
                  {d.value}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};

export default ReportChart;