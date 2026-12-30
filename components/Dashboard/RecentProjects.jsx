import { ArrowRight, Ellipsis } from "lucide-react";
import Link from "next/link";
import { recentProjects } from "./dashboardData";

const statusStyles = {
  "In progress": "bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  Planning: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function RecentProjects() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-6">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Recent projects</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A quick look at work across your portfolio</p>
        </div>
        <Link href="/projects" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200">
          All projects <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left">
          <thead>
            <tr className="bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:bg-slate-950/50 dark:text-slate-500">
              <th scope="col" className="px-6 py-3">Project</th>
              <th scope="col" className="px-4 py-3">Client</th>
              <th scope="col" className="px-4 py-3">Budget</th>
              <th scope="col" className="px-4 py-3">Deadline</th>
              <th scope="col" className="px-4 py-3">Progress</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentProjects.map((project) => (
              <tr key={project.id} className="transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                <th scope="row" className="px-6 py-4 font-medium">
                  <span className="block text-sm text-slate-800 dark:text-slate-100">{project.name}</span>
                </th>
                <td className="px-4 py-4">
                  <span className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{project.initials}</span>
                    {project.client}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm font-medium text-slate-700 dark:text-slate-200">{project.budget}</td>
                <td className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">{project.deadline}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${project.progress === 100 ? "bg-emerald-500" : "bg-indigo-500"}`} style={{ width: `${project.progress}%` }} />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[project.status]}`}>
                    {project.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <details className="group relative">
                    <summary className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 [&::-webkit-details-marker]:hidden dark:hover:bg-slate-800 dark:hover:text-slate-200">
                      <span className="sr-only">Actions for {project.name}</span>
                      <Ellipsis className="h-4 w-4" aria-hidden="true" />
                    </summary>
                    <div className="absolute right-0 top-9 z-20 w-36 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                      <Link href="/projects" className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800">Manage projects</Link>
                      <Link href="/projects" className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800">Create project</Link>
                    </div>
                  </details>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}