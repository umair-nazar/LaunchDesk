export default function ClientCard({
  client,
  handleDeleteClient,
  handleEditClient,
}) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 transition hover:border-purple-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
            {client.initials}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">
              {client.name}
            </h3>

            <p className="truncate text-sm text-slate-500">
              {client.company}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            client.status === "Active"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {client.status}
        </span>
      </div>

      <p className="mt-4 break-all text-sm text-slate-500">
        {client.email}
      </p>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-sm text-slate-600">
          Total Projects:
          <span className="ml-2 font-bold text-slate-900">
            {client.projects}
          </span>
        </p>
      </div>
<button
  onClick={() => handleEditClient(client)}
  className="mr-2 rounded-lg border border-purple-200 px-3 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50"
>
  Edit Client
</button>
      <button
        onClick={() => handleDeleteClient(client.id)}
        className="mt-4 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
      >
        Delete Client
      </button>
    </div>
  );
}
