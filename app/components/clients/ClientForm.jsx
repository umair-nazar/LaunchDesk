
export default function ClientForm({
  name,
  setName,
  company,
  setCompany,
  email,
  setEmail,
  handleAddClient,
}) {
  return (
    <form
      onSubmit={handleAddClient}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="mb-5 text-lg font-bold text-slate-900">
        Add New Client
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Client Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
        />
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white sm:w-auto"
      >
        Save Client
      </button>
    </form>
  );
}
