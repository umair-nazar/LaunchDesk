"use client";

import useProjects from "../../hooks/useProjects";
import useTasks from "../../hooks/useTasks";

import TaskStats from "../components/tasks/TaskStats";
import TaskForm from "../components/tasks/TaskForm";
import TaskCard from "../components/tasks/TaskCard";
import EditTaskForm from "../components/tasks/EditTaskForm";

export default function TasksPage() {
  // Get Projects
  const { projects } = useProjects();

  // Tasks Logic
  const {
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
  } = useTasks(projects);

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Tasks
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Organize and track your daily project tasks.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 sm:w-auto"
        >
          {showForm ? "Close Form" : "+ Create Task"}
        </button>
      </div>

      {/* Add Task Form */}
      {showForm && (
        <TaskForm
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          project={project}
          setProject={setProject}
          priority={priority}
          setPriority={setPriority}
          deadline={deadline}
          setDeadline={setDeadline}
          projects={projects}
          handleAddTask={handleAddTask}
        />
      )}

      {/* Edit Task Form */}
      {editingTask && (
        <EditTaskForm
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          editDescription={editDescription}
          setEditDescription={setEditDescription}
          editProject={editProject}
          setEditProject={setEditProject}
          editPriority={editPriority}
          setEditPriority={setEditPriority}
          editDeadline={editDeadline}
          setEditDeadline={setEditDeadline}
          projects={projects}
          handleUpdateTask={handleUpdateTask}
          handleCancelEdit={handleCancelEdit}
        />
      )}

      {/* Task Statistics */}
      <TaskStats
        totalTasks={totalTasks}
        pendingTasks={pendingTasks}
        inProgressTasks={inProgressTasks}
        completedTasks={completedTasks}
      />

      {/* Tasks List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            All Tasks
          </h2>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 sm:max-w-xs"
          />
        </div>

        {filteredTasks.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                handleDeleteTask={handleDeleteTask}
                handleEditClick={handleEditClick}
                handleStatusChange={handleStatusChange}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <h3 className="font-semibold text-slate-800">
              No Tasks Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or create a new task.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}