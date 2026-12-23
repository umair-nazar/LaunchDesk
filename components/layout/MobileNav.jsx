
"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "Clients", href: "/clients" },
  { name: "Projects", href: "/projects" },
  { name: "Tasks", href: "/tasks" },
  { name: "Settings", href: "/settings" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg border border-slate-200 p-2 text-slate-700"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <nav className="absolute left-0 top-12 z-50 w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm text-slate-700 hover:bg-slate-100"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
