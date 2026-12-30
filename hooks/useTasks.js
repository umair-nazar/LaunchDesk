import { useState } from "react";

const initialTasks = [
  {
    id: 1,
    title: "Design Homepage",
    description: "Create a modern and responsive homepage design.",
    project: "E-commerce Website",
    priority: "High",
    deadline: "2027-01-05",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Build Login Page",
    description: "Develop login and authentication interface.",
    project: "Dashboard Application",
    priority: "Medium",
    deadline: "2027-01-10",
    status: "Pending",
  },
  {
    id: 3,
    title: "Create Portfolio Layout",
    description: "Design portfolio sections and responsive layout.",
    project: "Portfolio Website",
    priority: "Low",
    deadline: "2027-01-15",
    status: "Completed",
  },
];

export default function useTasks(projects = []) {
  // Tasks State
  const [tasks, setTasks] = useState(initialTasks);

  // Add Task Form States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [project, setProject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  // Edit Task States
  const [editingTask, setEditingTask] = useState(null);

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editProject, setEditProject] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");
  const [editDeadline, setEditDeadline] = useState("");

  // Add Task
  const handleAddTask = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !project ||
      !deadline
    ) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      project,
      priority,
      deadline,
      status: "Pending",
    };

    setTasks((prev) => [...prev, newTask]);

    setTitle("");
    setDescription("");
    setProject("");
    setPriority("Medium");
    setDeadline("");
    setShowForm(false);
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  // Open Edit Form
  const handleEditClick = (task) => {
    setEditingTask(task);

    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditProject(task.project);
    setEditPriority(task.priority);
    setEditDeadline(task.deadline);
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Update Task
  const handleUpdateTask = (e) => {
    e.preventDefault();

    if (
      !editTitle.trim() ||
      !editDescription.trim() ||
      !editProject ||
      !editDeadline
    ) {
      alert("Please fill all fields");
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTask.id
          ? {
              ...task,
              title: editTitle.trim(),
              description: editDescription.trim(),
              project: editProject,
              priority: editPriority,
              deadline: editDeadline,
            }
          : task
      )
    );

    setEditingTask(null);
  };

  // Update Task Status
  const handleStatusChange = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  // Search Tasks
  const filteredTasks = tasks.filter((task) => {
    const searchValue = search.toLowerCase();

    return (
      task.title.toLowerCase().includes(searchValue) ||
      task.project.toLowerCase().includes(searchValue)
    );
  });

  // Task Statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return {
    tasks,

    title,
    setTitle,
    description,
    setDescription,
    project,
    setProject,
    priority,
    setPriority,
    deadline,
    setDeadline,

    showForm,
    setShowForm,

    search,
    setSearch,
    filteredTasks,

    editingTask,
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    editProject,
    setEditProject,
    editPriority,
    setEditPriority,
    editDeadline,
    setEditDeadline,

    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks,

    handleAddTask,
    handleDeleteTask,
    handleEditClick,
    handleCancelEdit,
    handleUpdateTask,
    handleStatusChange,
  };
}