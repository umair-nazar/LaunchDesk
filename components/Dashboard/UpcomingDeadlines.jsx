import { ArrowRight, CalendarClock } from "lucide-react";
import Link from "next/link";
import { upcomingDeadlines } from "./dashboardData";

export default function UpcomingDeadlines() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Upcoming deadlines</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Stay ahead of what’s due next</p>
        </div>
        <CalendarClock className="h-5 w-5 text-slate-400" aria-hidden="true" />
      </div>

      <ul className="mt-5 space-y-4">
        {upcomingDeadlines.map((deadline) => (
          <li key={deadline.id} className="flex items-center gap-3">
            <div className={`flex h-11 w-12 shrink-0 flex-col items-center justify-center rounded-xl border ${deadline.urgent ? "border-rose-100 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-400/10 dark:text-rose-300" : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>
              <span className="text-[10px] font-semibold uppercase leading-none">{deadline.date.split(" ")[0]}</span>
              <span className="mt-1 text-sm font-bold leading-none">{deadline.date.split(" ")[1]}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{deadline.title}</p>
              <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{deadline.detail}</p>
            </div>
            <span className={`shrink-0 text-[11px] font-medium ${deadline.urgent ? "text-rose-600 dark:text-rose-300" : "text-slate-400 dark:text-slate-500"}`}>
              {deadline.daysLeft}
            </span>
          </li>
        ))}
      </ul>

      <Link href="/projects" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200">
        View project schedule <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
}
