
const projects = [
  {
    id: 1,
    name: "E-commerce Website",
    client: "Ahmed Solutions",
    budget: "$1,200",
    deadline: "25 Dec 2026",
    progress: 100,
    status: "Completed",
  },
  {
    id: 2,
    name: "CRM Dashboard",
    client: "Tech Vision",
    budget: "$2,500",
    deadline: "30 Dec 2026",
    progress: 65,
    status: "In Progress",
  },
  {
    id: 3,
    name: "Portfolio Website",
    client: "Ali Khan",
    budget: "$800",
    deadline: "05 Jan 2027",
    progress: 35,
    status: "In Progress",
  },
  {
    id: 4,
    name: "Mobile App UI",
    client: "Creative Studio",
    budget: "$1,500",
    deadline: "15 Jan 2027",
    progress: 0,
    status: "Pending",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Projects
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track and manage all your freelance projects.
          </p>
        </div>

        <button className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto">
          + Create Project
        </button>
      </div>

      {/* Project Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Projects", value: "04", color: "text-purple-600" },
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

      {/* Projects List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          All Projects
        </h2>

        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-slate-200 p-4 transition hover:border-purple-300 hover:shadow-md sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Client: {project.client}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                    project.status === "Completed"
                      ? "bg-emerald-100 text-emerald-700"
                      : project.status === "In Progress"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {project.status}
                </span>

              </div>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-semibold text-slate-700">
                    {project.progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-purple-600 transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">Project Budget</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {project.budget}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Deadline</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {project.deadline}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
