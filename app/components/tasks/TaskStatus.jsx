export default function TaskStatus({ status, priority }) {
  const statusStyles = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-emerald-100 text-emerald-700",
  };

  const priorityStyles = {
    Low: "bg-slate-100 text-slate-600",
    Medium: "bg-orange-100 text-orange-700",
    High: "bg-red-100 text-red-700",
  };

  return (
    <div className="flex flex-wrap gap-2">
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          statusStyles[status] || "bg-slate-100 text-slate-700"
        }`}
      >
        {status}
      </span>

      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          priorityStyles[priority] || "bg-slate-100 text-slate-700"
        }`}
      >
        {priority} Priority
      </span>
    </div>
  );
}