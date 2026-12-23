
export default function SettingsPage() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your account and workspace preferences.
        </p>
      </div>

      {/* Profile Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Profile Information
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <label className="text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Umair Nazar"
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="umair@example.com"
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Company Name
            </label>
            <input
              type="text"
              defaultValue="LaunchDesk Studio"
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Job Title
            </label>
            <input
              type="text"
              defaultValue="Frontend Developer"
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

        </div>

        <button className="mt-6 w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto">
          Save Changes
        </button>
      </section>

      {/* Notification Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Notifications
        </h2>

        <div className="mt-5 space-y-5">

          <label className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Email Notifications
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Receive updates about your projects.
              </p>
            </div>
            <input type="checkbox" defaultChecked className="mt-1 h-5 w-5 accent-purple-600" />
          </label>

          <label className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Task Reminders
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Get reminders about upcoming deadlines.
              </p>
            </div>
            <input type="checkbox" defaultChecked className="mt-1 h-5 w-5 accent-purple-600" />
          </label>

          <label className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Marketing Updates
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Receive product news and announcements.
              </p>
            </div>
            <input type="checkbox" className="mt-1 h-5 w-5 accent-purple-600" />
          </label>

        </div>
      </section>

      {/* Account Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Account
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Manage your account security and preferences.
        </p>

        <button className="mt-5 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50">
          Delete Account
        </button>
      </section>

    </div>
  );
}
