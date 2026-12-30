export default function EditTaskForm({
  editTitle,
  setEditTitle,
  editDescription,
  setEditDescription,
  editProject,
  setEditProject,
  editPriority,
  setEditPriority,
  editDeadline,
  setEditDeadline,
  projects,
  handleUpdateTask,
  handleCancelEdit,
}) {
  return (
    <form
      onSubmit={handleUpdateTask}
      className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Edit Task
        </h2>

        <button
          type="button"
          onClick={handleCancelEdit}
          className="text-sm font-semibold text-slate-500 hover:text-red-600"
        >
          Cancel
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Task Title"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <select
          value={editProject}
          onChange={(e) => setEditProject(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
        >
          <option value="">Select Project</option>

          {projects.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Task Description"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="min-h-24 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />

        <select
          value={editPriority}
          onChange={(e) => setEditPriority(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          value={editDeadline}
          onChange={(e) => setEditDeadline(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />
      </div>

      <button
        type="submit"
        className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
      >
        Update Task
      </button>
    </form>
  );
}