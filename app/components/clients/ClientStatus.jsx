
export default function ClientStatus({ status, onToggle }) {
  const isActive = status === "Active";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
        isActive
          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
          : "bg-amber-100 text-amber-700 hover:bg-amber-200"
      }`}
    >
      {status}
    </button>
  );
}
