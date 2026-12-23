
export default function StatCard({ title, value, icon, color, change }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${color}`}>
          {icon}
        </div>
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        <span className="font-semibold text-emerald-600">
          {change}
        </span>
        {" "}from last month
      </p>

    </div>
  );
}
