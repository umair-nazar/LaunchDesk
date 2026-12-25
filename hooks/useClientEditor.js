
import { useState } from "react";

export default function useClientEditor() {
  const [editingClient, setEditingClient] = useState(null);

  const [editName, setEditName] = useState("");
  const [editCompany, setEditCompany] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const handleEditClient = (client) => {
    setEditingClient(client.id);

    setEditName(client.name);
    setEditCompany(client.company);
    setEditEmail(client.email);
  };

  const handleCancelEdit = () => {
    setEditingClient(null);

    setEditName("");
    setEditCompany("");
    setEditEmail("");
  };

  return {
    editingClient,
    editName,
    setEditName,
    editCompany,
    setEditCompany,
    editEmail,
    setEditEmail,
    handleEditClient,
    handleCancelEdit,
  };
}
