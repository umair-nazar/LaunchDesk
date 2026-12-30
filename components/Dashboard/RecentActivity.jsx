import {
  ArrowRight,
  CheckCheck,
  CircleDot,
  UserRoundPlus,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { recentActivity } from "./dashboardData";

const activityIcons = {
  client: UserRoundPlus,
  completed: CheckCheck,
  status: Workflow,
  task: CircleDot,
};

const activityTones = {
  client: "bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300",
  completed: "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
  status: "bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300",
  task: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function RecentActivity() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Recent activity</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">The latest updates in your workspace</p>
        </div>
        <Link href="/tasks" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200">
          View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ol className="mt-6">
        {recentActivity.map((item, index) => {
          const Icon = activityIcons[item.type];
          return (
            <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
              {index < recentActivity.length - 1 && (
                <span className="absolute bottom-0 left-4 top-9 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
              )}
              <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activityTones[item.type]}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.title}</p>
                  <time className="text-[11px] text-slate-400 dark:text-slate-500">{item.time}</time>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
