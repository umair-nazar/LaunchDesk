
import MobileNav from "./MobileNav";

export default function Header({ title, description }) {
  return (
    <header className="min-h-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

      <div className="flex items-center gap-3">
        <MobileNav />

        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-800">
            {title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <input
          type="text"
          placeholder="Search anything..."
          className="hidden sm:block w-64 max-w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-purple-500"
        />

        <div className="h-10 w-10 shrink-0 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold">
          U
        </div>
      </div>

    </header>
  );
}
