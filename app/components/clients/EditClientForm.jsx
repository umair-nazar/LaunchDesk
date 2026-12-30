
export default function EditClientForm({
  editName,
  setEditName,
  editCompany,
  setEditCompany,
  editEmail,
  setEditEmail,
  handleUpdateClient,
  handleCancelEdit,
}) {
  return (
    <form
      onSubmit={handleUpdateClient}
      className="rounded-2xl border border-violet-200 bg-violet-50/50 p-5 shadow-sm dark:border-violet-900/70 dark:bg-violet-950/20 sm:p-6"
    >
        
      <h2 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">
        Edit Client
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Client Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={editCompany}
          onChange={(e) => setEditCompany(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={editEmail}
          onChange={(e) => setEditEmail(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:col-span-2"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Update Client
        </button>

        <button
          type="button"
          onClick={handleCancelEdit}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}