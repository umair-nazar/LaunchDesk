"use client";

import useClients from "../../hooks/useClients";

import ClientStats from "../components/clients/Clientstats";
import ClientForm from "../components/clients/ClientForm";
import ClientCard from "../components/clients/ClientCard";
import EditClientForm from "../components/clients/EditClientForm";

export default function ClientsPage() {
  const {
    clients,
    name,
    setName,
    company,
    setCompany,
    email,
    setEmail,
    showForm,
    setShowForm,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    filteredClients,
    totalClients,
    activeClients,
    inactiveClients,
    editingClient,
    editName,
    setEditName,
    editCompany,
    setEditCompany,
    editEmail,
    setEditEmail,
    handleAddClient,
    handleDeleteClient,
    handleUpdateClient,
    handleEditClient,
    handleCancelEdit,
    handleToggleStatus,
  } = useClients();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">
            Workspace / Contacts
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Clients
            </h1>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {totalClients} total
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Keep your client relationships, contact details, and project activity in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          aria-expanded={showForm}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 transition hover:bg-violet-700 active:scale-[0.99] sm:w-auto"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            {showForm ? "−" : "+"}
          </span>
          {showForm ? "Close form" : "Add client"}
        </button>
      </header>

      {showForm && (
        <ClientForm
          name={name}
          setName={setName}
          company={company}
          setCompany={setCompany}
          email={email}
          setEmail={setEmail}
          handleAddClient={handleAddClient}
        />
      )}

      <ClientStats
        totalClients={totalClients}
        activeClients={activeClients}
        inactiveClients={inactiveClients}
      />

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Your clients
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Browse and manage your client directory.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
              Showing {filteredClients.length} of {totalClients}
            </p>
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {editingClient && (
            <EditClientForm
              editName={editName}
              setEditName={setEditName}
              editCompany={editCompany}
              setEditCompany={setEditCompany}
              editEmail={editEmail}
              setEditEmail={setEditEmail}
              handleUpdateClient={handleUpdateClient}
              handleCancelEdit={handleCancelEdit}
            />
          )}

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_170px_190px]">
            <label className="relative block">
              <span className="sr-only">Search clients</span>
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                placeholder="Search name, company, or email"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </label>

            <label>
              <span className="sr-only">Filter by status</span>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>

            <label>
              <span className="sr-only">Sort clients</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="name">Sort: Name A–Z</option>
                <option value="projects">Sort: Most projects</option>
              </select>
            </label>
          </div>

          {filteredClients.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredClients.map((client) => (
                <ClientCard
                  key={client.id}
                  client={client}
                  handleEditClient={handleEditClient}
                  handleDeleteClient={handleDeleteClient}
                  handleToggleStatus={() => handleToggleStatus(client.id)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-950/50">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="8" r="3.25" />
                  <path d="M3.5 19v-1.2A4.8 4.8 0 0 1 8.3 13h1.4a4.8 4.8 0 0 1 4.8 4.8V19" />
                  <path d="M17 8v6m-3-3h6" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                {clients.length === 0 ? "Start your client list" : "No matching clients"}
              </h3>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                {clients.length === 0
                  ? "Add your first client to keep their contact details and projects close at hand."
                  : "Try another search or adjust the status filter to find who you’re looking for."}
              </p>
              {clients.length === 0 ? (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-5 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Add your first client
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("All");
                  }}
                  className="mt-5 text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300"
                >
                  Clear search and filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}