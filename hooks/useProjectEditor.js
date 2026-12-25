import { useState } from "react";

export default function useProjectEditor() {
  const [editingProject, setEditingProject] = useState(null);

  const [editName, setEditName] = useState("");
  const [editClient, setEditClient] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDeadline, setEditDeadline] = useState("");

  // Open Edit Form
  const handleEditClick = (project) => {
    setEditingProject(project);

    setEditName(project.name);
    setEditClient(project.client);
    setEditDescription(project.description);
    setEditDeadline(project.deadline);
  };

  // Close Edit Form
  const handleCancelEdit = () => {
    setEditingProject(null);
  };

  return {
    editingProject,
    setEditingProject,

    editName,
    setEditName,

    editClient,
    setEditClient,

    editDescription,
    setEditDescription,

    editDeadline,
    setEditDeadline,

    handleEditClick,
    handleCancelEdit,
  };
}