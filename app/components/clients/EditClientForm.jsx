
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
      className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm sm:p-6"
    >
        
      <h2 className="mb-5 text-lg font-bold text-slate-900">
        Edit Client
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Client Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={editCompany}
          onChange={(e) => setEditCompany(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={editEmail}
          onChange={(e) => setEditEmail(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
        >
          Update Client
        </button>

        <button
          type="button"
          onClick={handleCancelEdit}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}