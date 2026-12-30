export default function ClientStats({
  totalClients,
  activeClients,
  inactiveClients,
}) {
  const stats = [
    {
      label: "Total clients",
      value: totalClients,
      note: "In your directory",
      tone: "violet",
      icon: "◎",
    },
    {
      label: "Active clients",
      value: activeClients,
      note: "Currently working with",
      tone: "emerald",
      icon: "↗",
    },
    {
      label: "Inactive clients",
      value: inactiveClients,
      note: "Not currently active",
      tone: "amber",
      icon: "◷",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                {stat.value}
              </p>
            </div>
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-semibold ${
                stat.tone === "emerald"
                  ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300"
                  : stat.tone === "amber"
                    ? "bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300"
                    : "bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300"
              }`}
              aria-hidden="true"
            >
              {stat.icon}
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            {stat.note}
          </p>
        </div>
      ))}
    </div>
  );
}
