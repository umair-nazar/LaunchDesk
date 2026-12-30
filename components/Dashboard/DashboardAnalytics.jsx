import { TrendingUp } from "lucide-react";
import {
  monthlyActivity,
  projectPerformance,
  revenueByMonth,
} from "./dashboardData";

function RevenueChart() {
  const chartWidth = 640;
  const chartHeight = 220;
  const padding = { top: 16, right: 12, bottom: 30, left: 12 };
  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight - padding.top - padding.bottom;
  const maxRevenue = 100;
  const points = revenueByMonth.map((point, index) => ({
    x: padding.left + (index / (revenueByMonth.length - 1)) * usableWidth,
    y: padding.top + (1 - point.revenue / maxRevenue) * usableHeight,
  }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${points.at(-1).x} ${chartHeight - padding.bottom} L ${points[0].x} ${chartHeight - padding.bottom} Z`;

  return (
    <div className="mt-6">
      <div className="flex gap-3">
        <div className="flex h-52 shrink-0 flex-col justify-between pb-7 pt-3 text-[10px] text-slate-400 dark:text-slate-500">
          <span>$10k</span>
          <span>$7.5k</span>
          <span>$5k</span>
          <span>$2.5k</span>
          <span>$0</span>
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="pointer-events-none absolute inset-x-0 bottom-7 top-3 flex flex-col justify-between" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((line) => (
              <div key={line} className="border-t border-dashed border-slate-200 dark:border-slate-800" />
            ))}
          </div>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="relative h-52 w-full overflow-visible"
            role="img"
            aria-label="Revenue increased steadily from January through December"
            preserveAspectRatio="none"
          >
            <path d={areaPath} fill="rgb(79 70 229 / 0.08)" />
            <path
              d={linePath}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {points.map((point, index) => (
              <circle
                key={revenueByMonth[index].month}
                cx={point.x}
                cy={point.y}
                r={index === points.length - 1 ? 5 : 2.5}
                fill={index === points.length - 1 ? "#ffffff" : "#4f46e5"}
                stroke="#4f46e5"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="-mt-1 grid grid-cols-6 text-[11px] text-slate-400 dark:text-slate-500 sm:grid-cols-12">
            {revenueByMonth.map((point) => (
              <span key={point.month} className="text-center">{point.month}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectPerformance() {
  return (
    <div className="flex h-full flex-col">
      <div className="mt-6 flex items-end gap-3">
        <p className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">12</p>
        <p className="pb-1 text-sm text-slate-500 dark:text-slate-400">projects this year</p>
      </div>
      <div className="mt-5 space-y-4">
        {projectPerformance.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
              <span className="font-medium text-slate-800 dark:text-slate-100">{item.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${(item.value / item.total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-auto pt-5 text-xs text-slate-400 dark:text-slate-500">
        Project status distribution
      </p>
    </div>
  );
}

function MonthlyActivity() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Monthly activity</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tasks and milestones completed</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          +14.8%
        </span>
      </div>
      <div className="mt-7 flex h-28 items-end gap-2 sm:gap-3" role="img" aria-label="Monthly activity was highest in December">
        {monthlyActivity.map((item) => (
          <div key={item.month} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <div
              className={`w-full max-w-7 rounded-t-md transition-colors ${item.month === "Dec" ? "bg-indigo-600" : "bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-400/15 dark:hover:bg-indigo-400/25"}`}
              style={{ height: `${item.value}%` }}
              title={`${item.month}: ${item.value} activity points`}
            />
            <span className="text-[10px] text-slate-400 dark:text-slate-500">{item.month}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardAnalytics() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Revenue overview</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A steady view of your business growth</p>
          </div>
          <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Jan – Dec 2026
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">$48,290</p>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">revenue collected</span>
        </div>
        <RevenueChart />
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Project performance</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Progress across your portfolio</p>
          </div>
          <ProjectPerformance />
        </section>
        <MonthlyActivity />
      </div>
    </div>
  );
}
