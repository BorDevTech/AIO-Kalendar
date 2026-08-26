// app/component.tsx
"use client";

import {
    createRootTaskAction,
    addSubtaskAction,
    updateTaskStatusAction,
} from "./adder";

function getChipStatusClass(status: string) {
    switch (status) {
        case "Completed":
            return "bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300 border-green-300 dark:border-green-800/60 hover:bg-green-100 dark:hover:bg-green-900/50";
        case "In Progress":
            return "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border-blue-300 dark:border-blue-800/60 hover:bg-blue-100 dark:hover:bg-blue-900/50";
        case "On Hold":
            return "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border-amber-300 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/50";
        case "Cancelled":
            return "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300 border-red-300 dark:border-red-800/60 hover:bg-red-100 dark:hover:bg-red-900/50";
        default:
            return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700/60 hover:bg-zinc-200 dark:hover:bg-zinc-700/80";
    }
}

export function SubtaskJumpChip({
    targetId,
    title,
    status,
    isCompleted,
}: {
    targetId: string;
    title: string;
    status: string;
    isCompleted: boolean;
}) {
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const target = document.getElementById(targetId);
        if (!target) return;

        // 1. Expand all collapsed ancestor <details>
        let current: HTMLElement | null = target;
        while (current) {
            if (current.tagName.toLowerCase() === "details") {
                (current as HTMLDetailsElement).open = true;
            }
            current = current.parentElement;
        }

        // 2. Expand target task itself
        if (target.tagName.toLowerCase() === "details") {
            (target as HTMLDetailsElement).open = true;
        }

        // 3. Scroll into center view
        target.scrollIntoView({ behavior: "smooth", block: "center" });

        // 4. Temporary highlight ring
        target.classList.add("ring-2", "ring-blue-500", "ring-offset-2", "rounded-xl");
        setTimeout(() => {
            target.classList.remove("ring-2", "ring-blue-500", "ring-offset-2", "rounded-xl");
        }, 1600);
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 border rounded-md text-[11px] font-medium transition-colors text-left ${getChipStatusClass(
                status
            )}`}
        >
            <span className="text-[9px] opacity-70 font-mono">↳</span>
            <span className={isCompleted ? "line-through opacity-75" : ""}>
                {title}
            </span>
            <span className="text-[9px] opacity-60 font-mono font-normal">
                ({status})
            </span>
        </button>
    );
}

export function CreateRootTaskForm() {
    return (
        <form
            action={createRootTaskAction}
            className="space-y-4 p-5 border rounded-xl bg-white dark:bg-zinc-900/50 shadow-sm"
        >
            <div>
                <label className="block text-xs font-semibold mb-1">Title *</label>
                <input
                    name="title"
                    placeholder="e.g. Implement Architecture"
                    required
                    className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-xs font-semibold mb-1">Description</label>
                <textarea
                    name="description"
                    rows={3}
                    placeholder="Task requirements and scope..."
                    className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-semibold mb-1">Priority</label>
                    <select
                        name="priority"
                        defaultValue="3"
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="1">1 - Urgent</option>
                        <option value="2">2 - High</option>
                        <option value="3">3 - Normal</option>
                        <option value="4">4 - Low</option>
                        <option value="5">5 - Backlog</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold mb-1">Status</label>
                    <select
                        name="status"
                        defaultValue="Pending"
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-semibold mb-1">Start Date</label>
                    <input
                        type="date"
                        name="startDate"
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold mb-1">Due Date</label>
                    <input
                        type="date"
                        name="dueDate"
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-semibold mb-1">Location</label>
                    <input
                        name="location"
                        placeholder="Office, Remote, etc."
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold mb-1">Assigned To</label>
                    <input
                        name="assignedTo"
                        placeholder="Name or team"
                        className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold mb-1">Tags (comma-separated)</label>
                <input
                    name="tags"
                    placeholder="backend, auth, v1"
                    className="w-full border p-2 rounded-md bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md text-sm transition-colors"
            >
                Create Root Task
            </button>
        </form>
    );
}

export function SubtaskForm({ parentId }: { parentId: string }) {
    return (
        <details className="group mt-2 border border-dashed rounded-lg bg-zinc-50/50 dark:bg-zinc-900/30 p-2 text-xs">
            <summary className="cursor-pointer font-medium text-blue-600 dark:text-blue-400 select-none hover:underline">
                + Add Full Subtask
            </summary>

            <form action={addSubtaskAction} className="mt-3 space-y-2.5">
                <input type="hidden" name="parentId" value={parentId} />

                <div>
                    <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Title *</label>
                    <input
                        name="title"
                        placeholder="Subtask title..."
                        required
                        className="w-full border p-1.5 text-xs rounded bg-white dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Description</label>
                    <textarea
                        name="description"
                        rows={2}
                        placeholder="Subtask details..."
                        className="w-full border p-1.5 text-xs rounded bg-white dark:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Priority</label>
                        <select
                            name="priority"
                            defaultValue="3"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        >
                            <option value="1">1 - Urgent</option>
                            <option value="2">2 - High</option>
                            <option value="3">3 - Normal</option>
                            <option value="4">4 - Low</option>
                            <option value="5">5 - Backlog</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Status</label>
                        <select
                            name="status"
                            defaultValue="Pending"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="On Hold">On Hold</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Start Date</label>
                        <input
                            type="date"
                            name="startDate"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Location</label>
                        <input
                            name="location"
                            placeholder="e.g. Remote"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Assigned To</label>
                        <input
                            name="assignedTo"
                            placeholder="Assignee"
                            className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-semibold text-zinc-500 mb-0.5">Tags (comma-separated)</label>
                    <input
                        name="tags"
                        placeholder="api, unit-test"
                        className="w-full border p-1 text-xs rounded bg-white dark:bg-zinc-800"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 py-1.5 rounded text-xs font-medium transition-colors"
                >
                    Add Subtask
                </button>
            </form>
        </details>
    );
}

export function UpdateStatusForm({
    taskId,
    currentStatus,
}: {
    taskId: string;
    currentStatus: string;
}) {
    return (
        <form action={updateTaskStatusAction} className="flex items-center gap-1.5">
            <input type="hidden" name="taskId" value={taskId} />
            <select
                key={currentStatus}
                name="status"
                defaultValue={currentStatus}
                className="border p-1 text-xs rounded bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
            </select>
            <button
                type="submit"
                className="bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 text-[10px] px-2.5 py-1 rounded font-medium hover:opacity-90 transition-opacity"
            >
                Set
            </button>
        </form>
    );
}