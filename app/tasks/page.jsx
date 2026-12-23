
const tasks = [
  {
    id: 1,
    title: "Design Homepage",
    project: "E-commerce Website",
    priority: "High",
    status: "Completed",
    dueDate: "23 Dec 2026",
  },
  {
    id: 2,
    title: "Develop Dashboard",
    project: "CRM Dashboard",
    priority: "High",
    status: "In Progress",
    dueDate: "25 Dec 2026",
  },
  {
    id: 3,
    title: "Create Login Page",
    project: "CRM Dashboard",
    priority: "Medium",
    status: "Pending",
    dueDate: "27 Dec 2026",
  },
  {
    id: 4,
    title: "Fix Responsive Layout",
    project: "Portfolio Website",
    priority: "Low",
    status: "In Progress",
    dueDate: "28 Dec 2026",
  },
];

export default function TasksPage() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Tasks
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Organize your work and track task progress.
          </p>
        </div>

        <button className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto">
          + Add New Task
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Tasks", value: "04", color: "text-purple-600" },
          { title: "Completed", value: "01", color: "text-emerald-600" },
          { title: "In Progress", value: "02", color: "text-blue-600" },
          { title: "Pending", value: "01", color: "text-amber-600" },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-500">{stat.title}</p>
            <h2 className={`mt-2 text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Tasks List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          All Tasks
        </h2>

        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-purple-300 sm:flex-row sm:items-center sm:justify-between"
            >
              {/* Task Information */}
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900">
                  {task.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {task.project}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  Due: {task.dueDate}
                </p>
              </div>

              {/* Priority and Status */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    task.priority === "High"
                      ? "bg-red-100 text-red-700"
                      : task.priority === "Medium"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {task.priority}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    task.status === "Completed"
                      ? "bg-emerald-100 text-emerald-700"
                      : task.status === "In Progress"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {task.status}
                </span>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
