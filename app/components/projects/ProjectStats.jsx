
export default function ProjectStats({
  totalProjects,
  inProgressProjects,
  completedProjects,
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

      {/* Total Projects */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total Projects</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          {totalProjects}
        </h2>
      </div>

      {/* In Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">In Progress</p>
        <h2 className="mt-2 text-3xl font-bold text-blue-600">
          {inProgressProjects}
        </h2>
      </div>

      {/* Completed */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Completed</p>
        <h2 className="mt-2 text-3xl font-bold text-emerald-600">
          {completedProjects}
        </h2>
      </div>

    </div>
  );
}
