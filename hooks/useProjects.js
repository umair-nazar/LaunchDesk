import { useState } from "react";
import useProjectEditor from "./useProjectEditor";

const initialProjects = [
  {
    id: 1,
    name: "E-commerce Website",
    client: "Ahmed Solutions",
    description: "Complete online shopping website development.",
    deadline: "2027-01-15",
    status: "In Progress",
    progress: 60,
  },
  {
    id: 2,
    name: "Portfolio Website",
    client: "Tech Vision",
    description: "Professional portfolio website design and development.",
    deadline: "2027-01-20",
    status: "Planning",
    progress: 20,
  },
  {
    id: 3,
    name: "Dashboard Application",
    client: "Creative Studio",
    description: "Business dashboard with analytics and reports.",
    deadline: "2027-01-10",
    status: "Completed",
    progress: 100,
  },
];

export default function useProjects() {
  // Projects State
  const [projects, setProjects] = useState(initialProjects);

  // Add Project Form States
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  // Edit Project Hook
  const {
    editingProject,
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
    setEditingProject,
  } = useProjectEditor();

  // Add Project
  const handleAddProject = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !client.trim() ||
      !description.trim() ||
      !deadline
    ) {
      alert("Please fill all fields");
      return;
    }

    const newProject = {
      id: Date.now(),
      name: name.trim(),
      client: client.trim(),
      description: description.trim(),
      deadline,
      status: "Planning",
      progress: 0,
    };

    setProjects((prev) => [...prev, newProject]);

    setName("");
    setClient("");
    setDescription("");
    setDeadline("");
    setShowForm(false);
  };

  // Delete Project
  const handleDeleteProject = (id) => {
    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    );
  };

  // Update Project Status
const handleStatusChange = (id, newStatus) => {
  const progressValues = {
    Planning: 0,
    "In Progress": 50,
    Completed: 100,
  };

  setProjects((prev) =>
    prev.map((project) =>
      project.id === id
        ? {
            ...project,
            status: newStatus,
            progress: progressValues[newStatus],
          }
        : project
    )
  );
};

  // Update Project
  const handleUpdateProject = (e) => {
    e.preventDefault();

    if (
      !editName.trim() ||
      !editClient.trim() ||
      !editDescription.trim() ||
      !editDeadline
      
    ) {
      alert("Please fill all fields");
      
      return;
    }

    setProjects((prev) =>
      prev.map((project) =>
        project.id === editingProject.id
          ? {
              ...project,
              name: editName.trim(),
              client: editClient.trim(),
              description: editDescription.trim(),
              deadline: editDeadline,
            }
          : project
      )
    );

    setEditingProject(null);
  };

  // Search Projects
  const filteredProjects = projects.filter((project) => {
    const searchValue = search.toLowerCase();

    return (
      project.name.toLowerCase().includes(searchValue) ||
      project.client.toLowerCase().includes(searchValue)
    );
  });

  // Project Statistics
  const totalProjects = projects.length;

  const inProgressProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  return {
    projects,

    name,
    setName,
    client,
    setClient,
    description,
    setDescription,
    deadline,
    setDeadline,

    showForm,
    setShowForm,

    search,
    setSearch,

    filteredProjects,

    totalProjects,
    inProgressProjects,
    completedProjects,

    handleAddProject,
    handleDeleteProject,

    handleStatusChange,

    // Edit Project Values
    editingProject,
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
    handleUpdateProject,
  };
}