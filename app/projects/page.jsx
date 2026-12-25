"use client";

import useProjects from "../../hooks/useProjects";

import ProjectStats from "../components/projects/ProjectStats";
import ProjectForm from "../components/projects/ProjectForm";
import ProjectCard from "../components/projects/ProjectCard";
import EditProjectForm from "../components/projects/EditProjectForm";




export default function ProjectsPage() {
  const {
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
    handleStatusChange,
  } = useProjects();

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Projects
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Track and manage all your freelance projects.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto"
        >
          {showForm ? "Close Form" : "+ Create Project"}
        </button>
      </div>

      {/* Add Project Form */}
      {showForm && (
        <ProjectForm
          name={name}
          setName={setName}
          client={client}
          setClient={setClient}
          description={description}
          setDescription={setDescription}
          deadline={deadline}
          setDeadline={setDeadline}
          handleAddProject={handleAddProject}
        />
      )}

      {/* Edit Project Form */}
      {editingProject && (
        <EditProjectForm
          editName={editName}
          setEditName={setEditName}
          editClient={editClient}
          setEditClient={setEditClient}
          editDescription={editDescription}
          setEditDescription={setEditDescription}
          editDeadline={editDeadline}
          setEditDeadline={setEditDeadline}
          handleUpdateProject={handleUpdateProject}
          handleCancelEdit={handleCancelEdit}
        />
      )}

      {/* Project Statistics */}
      <ProjectStats
        totalProjects={totalProjects}
        inProgressProjects={inProgressProjects}
        completedProjects={completedProjects}
      />

      {/* Projects List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            All Projects
          </h2>

          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:max-w-xs"
          />
        </div>

        {/* Project Cards */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {filteredProjects.map((project) => (
   <ProjectCard
  key={project.id}
  project={project}
  handleEditClick={handleEditClick}
  handleDeleteProject={handleDeleteProject}
  handleStatusChange={handleStatusChange}
/>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <h3 className="font-semibold text-slate-800">
              No Projects Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or create a new project.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}