export default function EditProjectForm({
  editName,
  setEditName,
  editClient,
  setEditClient,
  editDescription,
  setEditDescription,
  editDeadline,
  setEditDeadline,
  handleUpdateProject,
  handleCancelEdit,
}) {
  return (
    <form
      onSubmit={handleUpdateProject}
      className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Edit Project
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
          placeholder="Project Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <input
          type="text"
          placeholder="Client Name"
          value={editClient}
          onChange={(e) => setEditClient(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <textarea
          placeholder="Project Description"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="min-h-24 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />

        <input
          type="date"
          value={editDeadline}
          onChange={(e) => setEditDeadline(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />
      </div>

      <button
        type="submit"
        className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
      >
        Update Project
      </button>
    </form>
  );
}