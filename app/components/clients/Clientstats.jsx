
export default function ClientStats({
  totalClients,
  activeClients,
  inactiveClients,
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Total Clients */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total Clients</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          {totalClients}
        </h2>
      </div>

      {/* Active Clients */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Active Clients</p>
        <h2 className="mt-2 text-3xl font-bold text-emerald-600">
          {activeClients}
        </h2>
      </div>

      {/* Inactive Clients */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
        <p className="text-sm text-slate-500">Inactive Clients</p>
        <h2 className="mt-2 text-3xl font-bold text-amber-600">
          {inactiveClients}
        </h2>
      </div>
    </div>
  );
}
