import ProjectStatus from "./ProjectStatus";

export default function ProjectCard({
  project,
  handleEditClick,
  handleDeleteProject,
  handleStatusChange,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* Project Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {project.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {project.client}
          </p>
        </div>

      <select
  value={project.status}
  onChange={(e) =>
    handleStatusChange(project.id, e.target.value)
  }
  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-purple-500"
>
  <option value="Planning">Planning</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
</select>

      </div>

      {/* Description */}
      <p className="mt-4 text-sm text-slate-600">
        {project.description}
      </p>

      {/* Progress */}
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-500">Progress</span>

          <span className="font-semibold text-slate-800">
            {project.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-purple-600"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* Deadline and Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

        <p className="text-sm text-slate-500">
          Deadline:
          <span className="ml-2 font-semibold text-slate-800">
            {project.deadline}
          </span>
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleEditClick(project)}
            className="rounded-lg border border-purple-200 px-3 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => handleDeleteProject(project.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}