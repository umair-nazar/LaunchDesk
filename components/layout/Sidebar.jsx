
import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "Clients", href: "/clients" },
  { name: "Projects", href: "/projects" },
  { name: "Tasks", href: "/tasks" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
   <aside className="hidden md:block w-64 shrink-0 min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold">
        LaunchDesk
      </h1>

      <p className="text-xs text-slate-400 mt-1">
        Freelance Workspace
      </p>

      <nav className="mt-10 space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
