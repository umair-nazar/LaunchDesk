import { CalendarDays, Sparkles } from "lucide-react";
import DashboardAnalytics from "../components/Dashboard/DashboardAnalytics";
import QuickActions from "../components/Dashboard/QuickActions";
import RecentActivity from "../components/Dashboard/RecentActivity";
import RecentProjects from "../components/Dashboard/RecentProjects";
import StatCard from "../components/Dashboard/Statecard";
import UpcomingDeadlines from "../components/Dashboard/UpcomingDeadlines";
import { dashboardStats } from "../components/Dashboard/dashboardData";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      <header className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Business overview
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Welcome back, Umair
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Here’s what’s happening across your clients, projects, and tasks.
          </p>
        </div>

        <div className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <CalendarDays className="h-4 w-4 text-slate-400" aria-hidden="true" />
          Dec 30, 2026
        </div>
      </header>

      <QuickActions />

      <section aria-label="Business statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <div className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-[minmax(0,1.8fr)_minmax(340px,0.9fr)]">
        <DashboardAnalytics />
        <div className="space-y-5">
          <RecentActivity />
          <UpcomingDeadlines />
        </div>
      </div>

      <RecentProjects />
    </div>
  );
}
