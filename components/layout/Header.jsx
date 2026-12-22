
export default function Header({ title, description }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-500">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-5">
        <input
          type="text"
          placeholder="Search anything..."
          className="w-64 rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-purple-500"
        />

        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold">
          U
        </div>
      </div>

    </header>
  );
}
