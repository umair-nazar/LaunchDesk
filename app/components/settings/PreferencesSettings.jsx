export default function PreferencesSettings({
  theme,
  setTheme,
  notifications,
  setNotifications,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">
          Preferences
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Customize your application experience.
        </p>
      </div>

      <div className="space-y-6">

        {/* Theme */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold text-slate-800">
              Appearance
            </h3>

            <p className="text-sm text-slate-500">
              Choose your preferred theme.
            </p>
          </div>

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="rounded-lg border border-slate-200 px-4 py-2 outline-none focus:border-purple-500"
          >
            <option value="light">Light Mode</option>
            <option value="dark">Dark Mode</option>
          </select>
        </div>

        <div className="border-t border-slate-100" />

        {/* Notifications */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-slate-800">
              Email Notifications
            </h3>

            <p className="text-sm text-slate-500">
              Receive updates through email.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="h-5 w-5 accent-purple-600"
          />
        </div>

      </div>
    </div>
  );
}