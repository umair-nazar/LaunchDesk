import TaskStatus from "./TaskStatus";

export default function TaskCard({
  task,
  handleDeleteTask,
  handleEditClick,
  handleStatusChange,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* Task Information */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {task.title}
          </h3>

          <p className="mt-1 text-sm text-purple-600">
            {task.project}
          </p>
        </div>

        <TaskStatus
          status={task.status}
          priority={task.priority}
        />
      </div>

      {/* Description */}
      <p className="mt-4 text-sm text-slate-600">
        {task.description}
      </p>

      {/* Deadline */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-500">
          Deadline:
          <span className="ml-2 font-semibold text-slate-800">
            {task.deadline}
          </span>
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleEditClick(task)}
            className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => handleDeleteTask(task.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Status Update */}
      <div className="mt-4">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Update Status
        </label>

        <select
          value={task.status}
          onChange={(e) =>
            handleStatusChange(task.id, e.target.value)
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-purple-500 sm:w-52"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}