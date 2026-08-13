import { Download } from "lucide-react";

const toCSV = (rows) => {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const escape = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const lines = [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ];
  return lines.join("\n");
};

const ExportButton = ({ data = [], filename = "report" }) => {
  const handleExport = () => {
    if (!data.length) return;
    const csv = toCSV(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      disabled={!data.length}
      className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium
                 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Download size={16} />
      Export CSV
    </button>
  );
};

export default ExportButton;