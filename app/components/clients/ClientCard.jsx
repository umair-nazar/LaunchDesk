export default function ClientCard({
  client,
  handleDeleteClient,
  handleEditClient,
  handleToggleStatus,
}) {
  const isActive = client.status === "Active";

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-900 dark:hover:shadow-black/20 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-sm font-bold tracking-wide text-violet-700 ring-4 ring-violet-50 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/5">
            {client.initials}
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {client.name}
            </h3>
            <p className="mt-0.5 truncate text-sm text-slate-500 dark:text-slate-400">
              {client.company}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleStatus}
          aria-label={`Mark ${client.name} as ${
            isActive ? "inactive" : "active"
          }`}
          title="Click to change client status"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
            isActive
              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-400/15"
              : "bg-amber-50 text-amber-700 hover:bg-amber-100 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:bg-amber-400/15"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isActive ? "bg-emerald-500" : "bg-amber-500"
            }`}
            aria-hidden="true"
          />
          {client.status}
        </button>
      </div>

      <a
        href={`mailto:${client.email}`}
        className="mt-5 block w-fit max-w-full truncate text-sm text-slate-500 transition hover:text-violet-700 hover:underline dark:text-slate-400 dark:hover:text-violet-300"
      >
        {client.email}
      </a>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Projects
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
            {client.projects}{" "}
            {client.projects === 1 ? "project" : "projects"}
          </p>
        </div>
        <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-white px-2 text-sm font-bold text-slate-700 shadow-sm dark:bg-slate-700 dark:text-slate-100">
          {client.projects}
        </span>
      </div>

      <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => handleEditClient(client)}
          className="flex-1 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 active:scale-[0.99]"
        >
          Edit client
        </button>
        <button
          type="button"
          onClick={() => handleDeleteClient(client.id)}
          aria-label={`Delete ${client.name}`}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-rose-900 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
