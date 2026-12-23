"use client";

import { useState } from "react";

const initialClients = [
  {
    id: 1,
    name: "Ahmed Khan",
    company: "Ahmed Solutions",
    email: "ahmed@example.com",
    projects: 4,
    status: "Active",
    initials: "AK",
  },
  {
    id: 2,
    name: "Ali Raza",
    company: "Tech Vision",
    email: "ali@example.com",
    projects: 2,
    status: "Active",
    initials: "AR",
  },
  {
    id: 3,
    name: "Sara Ahmed",
    company: "Creative Studio",
    email: "sara@example.com",
    projects: 3,
    status: "Inactive",
    initials: "SA",
  },
  {
    id: 4,
    name: "Usman Malik",
    company: "Digital Hub",
    email: "usman@example.com",
    projects: 1,
    status: "Active",
    initials: "UM",
  },
];

export default function ClientsPage() {
  const [clients, setClients] = useState(initialClients);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [showForm, setShowForm] = useState(false);
  const handleAddClient = (e) => {
  e.preventDefault();

  if (!name.trim() || !company.trim() || !email.trim()) {
    alert("Please fill all fields");
    return;
  }

  const newClient = {
    id: Date.now(),
    name,
    company,
    email,
    projects: 0,
    status: "Active",
    initials: name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2),
  };

  setClients([...clients, newClient]);

  setName("");
  setCompany("");
  setEmail("");
  setShowForm(false);
};

const totalClients = clients.length;

const activeClients = clients.filter(
  (client) => client.status === "Active"
).length;

const inactiveClients = clients.filter(
  (client) => client.status === "Inactive"
).length;

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Clients
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage and keep track of your business clients.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full sm:w-auto rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 transition"
        >
          {showForm ? "✕ Close Form" : "+ Add New Client"}
        </button>
      </div>

      {/* Add Client Form */}
      {showForm && (
<form
  onSubmit={handleAddClient}
  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
>
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Add New Client
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Client Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:col-span-2"
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white sm:w-auto"
          >
            Save Client
          </button>
        </form>
      )}

      {/* Client Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Clients</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
          {totalClients}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Active Clients</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
           {activeClients}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
          <p className="text-sm text-slate-500">Inactive Clients</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-600">
        {inactiveClients}
          </h2>
        </div>

      </div>

      {/* Clients List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

        <h2 className="mb-5 text-lg font-bold text-slate-900">
          All Clients
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {clients.map((client) => (
            <div
              key={client.id}
              className="rounded-xl border border-slate-200 p-4 transition hover:border-purple-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                    {client.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-slate-900">
                      {client.name}
                    </h3>
                    <p className="truncate text-sm text-slate-500">
                      {client.company}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    client.status === "Active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {client.status}
                </span>

              </div>

              <p className="mt-4 break-all text-sm text-slate-500">
                {client.email}
              </p>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-sm text-slate-600">
                  Total Projects:
                  <span className="ml-2 font-bold text-slate-900">
                    {client.projects}
                  </span>
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}