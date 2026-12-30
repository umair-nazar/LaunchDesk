
import { useState } from "react";
import useClientEditor from "./useClientEditor";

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

export default function useClients() {
  // Clients state
  const [clients, setClients] = useState(initialClients);

  // Add client form states
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  // Edit client hook
  const {
    editingClient,
    editName,
    setEditName,
    editCompany,
    setEditCompany,
    editEmail,
    setEditEmail,
    handleEditClient,
    handleCancelEdit,
  } = useClientEditor();

  // Add Client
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

    setClients((prev) => [...prev, newClient]);

    setName("");
    setCompany("");
    setEmail("");
    setShowForm(false);
  };

  // Delete Client
  const handleDeleteClient = (id) => {
    setClients((prev) =>
      prev.filter((client) => client.id !== id)
    );
  };

  // Update Client
  const handleUpdateClient = (e) => {
    e.preventDefault();

    if (!editName.trim() || !editCompany.trim() || !editEmail.trim()) {
      alert("Please fill all fields");
      return;
    }

    setClients((prev) =>
      prev.map((client) =>
        client.id === editingClient
          ? {
              ...client,
              name: editName,
              company: editCompany,
              email: editEmail,
              initials: editName
                .split(" ")
                .map((word) => word[0])
                .join("")
                .toUpperCase()
                .slice(0, 2),
            }
          : client
      )
    );

    handleCancelEdit();
  };

  // Toggle Client Status
  const handleToggleStatus = (id) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id
          ? {
              ...client,
              status:
                client.status === "Active" ? "Inactive" : "Active",
            }
          : client
      )
    );
  };

  // Client Statistics
  const totalClients = clients.length;

  const activeClients = clients.filter(
    (client) => client.status === "Active"
  ).length;

  const inactiveClients = clients.filter(
    (client) => client.status === "Inactive"
  ).length;

  // Search Clients
  const filteredClients = clients
    .filter((client) => {
      const searchValue = search.trim().toLowerCase();
      const matchesSearch = [client.name, client.company, client.email].some(
        (value) => value.toLowerCase().includes(searchValue)
      );
      const matchesStatus = statusFilter === "All" || client.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((first, second) =>
      sortBy === "projects"
        ? second.projects - first.projects || first.name.localeCompare(second.name)
        : first.name.localeCompare(second.name)
    );

  // Return everything needed by the page
  return {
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
  };
}
