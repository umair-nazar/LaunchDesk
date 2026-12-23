
const projects = [
  {
    id: 1,
    name: "E-commerce Website",
    client: "Ahmed Solutions",
    status: "Completed",
  },
  {
    id: 2,
    name: "CRM Dashboard",
    client: "Tech Vision",
    status: "In Progress",
  },
  {
    id: 3,
    name: "Portfolio Website",
    client: "Ali Khan",
    status: "Pending",
  },
];

export default function RecentProjects() {
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="text-xl font-bold text-slate-900">
        Recent Projects
      </h2>

      <div className="mt-6 space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex items-center justify-between border-b border-slate-100 pb-4"
          >
            <div>
              <h3 className="font-semibold text-slate-800">
                {project.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {project.client}
              </p>
            </div>

           
<span
  className={`rounded-full px-4 py-2 text-xs font-bold ${
    project.status === "Completed"
      ? "bg-green-500 text-white shadow-sm shadow-green-200"
      : project.status === "In Progress"
      ? "bg-blue-500 text-white shadow-sm shadow-blue-200"
      : "bg-amber-500 text-white shadow-sm shadow-amber-200"
  }`}
>
  {project.status}
</span>

          </div>
        ))}
      </div>

    </div>
  );
}
