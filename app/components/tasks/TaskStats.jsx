export default function TaskStats({
  totalTasks,
  pendingTasks,
  inProgressTasks,
  completedTasks,
}) {
  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      color: "text-purple-600",
    },
    {
      title: "Pending",
      value: pendingTasks,
      color: "text-amber-600",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      color: "text-blue-600",
    },
    {
      title: "Completed",
      value: completedTasks,
      color: "text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">
            {stat.title}
          </p>

          <h2 className={`mt-2 text-3xl font-bold ${stat.color}`}>
            {stat.value}
          </h2>
        </div>
      ))}
    </div>
  );
}