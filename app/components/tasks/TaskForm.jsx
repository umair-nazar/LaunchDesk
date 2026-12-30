export default function TaskForm({
  title,
  setTitle,
  description,
  setDescription,
  project,
  setProject,
  priority,
  setPriority,
  deadline,
  setDeadline,
  projects,
  handleAddTask,
}) {
  return (
    <form
      onSubmit={handleAddTask}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="mb-5 text-lg font-bold text-slate-900">
        Add New Task
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <select
          value={project}
          onChange={(e) => setProject(e.target.value)}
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
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-24 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto"
      >
        Save Task
      </button>
    </form>
  );
}