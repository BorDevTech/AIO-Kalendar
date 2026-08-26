// app/page.tsx
import { Task } from "@/classes/Task.model";
import { mockDatabase } from "@/lib/mockDb";
import {
  CreateRootTaskForm,
  SubtaskForm,
  UpdateStatusForm,
  SubtaskJumpChip,
} from "./component";

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 border-green-300";
    case "In Progress":
      return "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-300";
    case "On Hold":
      return "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-300";
    case "Cancelled":
      return "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-red-300";
    default:
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-300";
  }
}

function getTaskBadgeClass(status: string) {
  switch (status) {
    case "Completed":
      return "border-green-500 opacity-75";
    case "In Progress":
      return "border-blue-400 dark:border-blue-600";
    case "On Hold":
      return "border-amber-400 dark:border-amber-600";
    case "Cancelled":
      return "border-red-400 dark:border-red-600";
    default:
      return "border-zinc-300 dark:border-zinc-700";
  }
}

function TaskNode({ task }: { task: Task }) {
  const isCompleted = task.completed;

  return (
    <details
      id={task.id}
      open
      className={`group border-l-2 pl-3 my-2 transition-all select-none scroll-mt-12 ${getTaskBadgeClass(
        task.status
      )}`}
    >
      {/* Sticky Header */}
      <summary className="sticky top-0 z-10 cursor-pointer list-none p-2 rounded-lg bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm border-b border-transparent group-open:border-zinc-200 dark:group-open:border-zinc-800/80 shadow-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-zinc-400 text-xs transition-transform duration-150 group-open:rotate-90">
              ▶
            </span>
            <span className="text-[10px] font-mono text-zinc-400">{task.id}</span>
            <span className="text-[10px] px-1.5 py-0.2 bg-zinc-100 dark:bg-zinc-800 rounded font-mono">
              P{task.priority}
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getStatusBadgeClass(
                task.status
              )}`}
            >
              {task.status}
            </span>
            <p
              className={`text-sm font-semibold truncate ${isCompleted ? "line-through text-zinc-400" : ""
                }`}
            >
              {task.title}
            </p>
          </div>

          {task.subtasks.length > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium font-mono shrink-0">
              {task.subtasks.length} {task.subtasks.length === 1 ? "subtask" : "subtasks"}
            </span>
          )}
        </div>

        {/* Subtask Jump Chips */}
        {task.subtasks.length > 0 && (
          <div className="ml-5 mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-medium text-zinc-400">Subtasks:</span>
            {task.subtasks.map((sub) => (
              <SubtaskJumpChip
                key={sub.id}
                targetId={sub.id}
                title={sub.title}
                status={sub.status}
                isCompleted={sub.completed}
              />
            ))}
          </div>
        )}
      </summary>

      {/* Collapsible Content Area */}
      <div className="pl-5 pt-2 space-y-3">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            {task.description && (
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-zinc-500 pt-0.5">
              {task.assignedTo && task.assignedTo !== "Unassigned" && (
                <span>👤 {task.assignedTo}</span>
              )}
              {task.location && task.location !== "No location specified" && (
                <span>📍 {task.location}</span>
              )}
              {task.dueDate && (
                <span>📅 Due: {new Date(task.dueDate).toLocaleDateString()}</span>
              )}
            </div>

            {task.tags && task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 rounded text-[10px] text-zinc-600 dark:text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <UpdateStatusForm taskId={task.id} currentStatus={task.status} />
        </div>

        <SubtaskForm parentId={task.id} />

        {/* Nested Subtask Nodes */}
        {task.subtasks.length > 0 && (
          <div className="pt-1">
            {task.subtasks.map((sub) => (
              <TaskNode key={sub.id} task={sub} />
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

export default async function Page() {
  const { tasks } = mockDatabase;

  return (
    <main className="h-screen w-screen overflow-hidden p-6 md:p-8 bg-zinc-50/40 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Fixed / Independently Scrollable Form */}
        <section className="lg:col-span-5 h-full overflow-y-auto pr-2 space-y-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Create Task</h1>
            <p className="text-sm text-zinc-500">
              Instantiate new root tasks with complete domain properties.
            </p>
          </div>
          <CreateRootTaskForm />
        </section>

        {/* Right Column: Fixed Screen Height with Infinite Internal Scroll */}
        <section className="lg:col-span-7 h-full flex flex-col overflow-hidden">
          <div className="flex justify-between items-baseline border-b pb-3 mb-3 dark:border-zinc-800 shrink-0">
            <h2 className="text-xl font-bold tracking-tight">Task Directory</h2>
            <span className="text-xs text-zinc-400 font-mono">
              Total Root Tasks: {tasks.length}
            </span>
          </div>

          {/* Scrollable Container */}
          <div className="flex-1 overflow-y-auto pr-3 space-y-4 scroll-smooth">
            {tasks.length === 0 ? (
              <div className="p-8 border border-dashed rounded-xl text-center text-zinc-400 text-sm">
                No tasks found. Create one using the form on the left.
              </div>
            ) : (
              tasks.map((rootTask) => (
                <div
                  key={rootTask.id}
                  className="p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm space-y-2"
                >
                  <TaskNode task={rootTask} />
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}