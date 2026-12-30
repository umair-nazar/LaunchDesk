import { ArrowUpRight, BriefcaseBusiness, ListPlus, UserRoundPlus } from "lucide-react";
import Link from "next/link";

const actions = [
  {
    href: "/clients",
    label: "Add client",
    description: "Grow your network",
    icon: UserRoundPlus,
  },
  {
    href: "/projects",
    label: "Create project",
    description: "Start new work",
    icon: BriefcaseBusiness,
  },
  {
    href: "/tasks",
    label: "Add task",
    description: "Plan your next step",
    icon: ListPlus,
  },
];

export default function QuickActions() {
  return (
    <nav aria-label="Quick actions" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.href}
            href={action.href}
            className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-400/10 dark:text-indigo-300 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">{action.label}</span>
              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{action.description}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
}
