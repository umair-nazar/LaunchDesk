
"use client";

import useClients from "../../hooks/useClients";

import ClientStats from "../components/clients/Clientstats";
import ClientForm from "../components/clients/ClientForm";
import ClientCard from "../components/clients/ClientCard";
import EditClientForm from "../components/clients/EditClientForm";
import ClientStatus from "../components/clients/ClientStatus";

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
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Clients
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage and keep track of your business clients.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto"
        >
          {showForm ? "✕ Close Form" : "+ Add New Client"}
        </button>
      </div>

      {/* Add Client Form */}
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

      {/* Statistics */}
      <ClientStats
        totalClients={totalClients}
        activeClients={activeClients}
        inactiveClients={inactiveClients}
      />

      {/* Clients List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          All Clients
        </h2>

        {/* Edit Form */}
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

        {/* Search */}
        <input
          type="text"
          placeholder="Search by client name or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500"
        />

        {/* Client Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => (
              <div key={client.id}>
                <ClientCard
                  client={client}
                  handleEditClient={handleEditClient}
                  handleDeleteClient={handleDeleteClient}
                />

                <div className="mt-2">
                  <ClientStatus
                    status={client.status}
                    onToggle={() => handleToggleStatus(client.id)}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full py-8 text-center text-sm text-slate-500">
              {clients.length === 0
                ? "No clients added yet."
                : "No clients found. Try another search."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}