// app/adder.ts
"use server";

import { revalidatePath } from "next/cache";
import { Task, TTaskInput } from "@/classes/Task.model";
import { mockDatabase, findTaskById } from "@/lib/mockDb";

export async function createRootTaskAction(formData: FormData) {
  const title = (formData.get("title") as string) || "Untitled Task";
  const description =
    (formData.get("description") as string) || "No description provided";
  const priority = Number(formData.get("priority") || 3) as 1 | 2 | 3 | 4 | 5;
  const status = (formData.get("status") as TTaskInput["status"]) || "Pending";
  const location =
    (formData.get("location") as string) || "No location specified";
  const assignedTo = (formData.get("assignedTo") as string) || "Unassigned";

  const rawStartDate = formData.get("startDate") as string;
  const rawDueDate = formData.get("dueDate") as string;
  const startDate = rawStartDate ? new Date(rawStartDate) : new Date();
  const dueDate = rawDueDate ? new Date(rawDueDate) : new Date();

  const rawTags = formData.get("tags") as string;
  const tags = rawTags
    ? rawTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  const newTask = new Task({
    title,
    description,
    priority,
    status,
    startDate,
    dueDate,
    location,
    assignedTo,
    tags,
    parentTask: null,
    subtasks: [],
  });

  mockDatabase.tasks.push(newTask);
  revalidatePath("/", "layout");
}

export async function addSubtaskAction(formData: FormData) {
  const parentId = formData.get("parentId") as string;
  const targetParent = findTaskById(mockDatabase.tasks, parentId);
  if (!targetParent) {
    throw new Error(`Target task with ID "${parentId}" could not be found.`);
  }

  // Extract all Task domain fields
  const title = (formData.get("title") as string) || "Untitled Subtask";
  const description =
    (formData.get("description") as string) || "No description provided";
  const priority = Number(formData.get("priority") || 3) as 1 | 2 | 3 | 4 | 5;
  const status = (formData.get("status") as TTaskInput["status"]) || "Pending";
  const location =
    (formData.get("location") as string) || targetParent.location;
  const assignedTo = (formData.get("assignedTo") as string) || "Unassigned";

  // Parse Dates
  const rawStartDate = formData.get("startDate") as string;
  const rawDueDate = formData.get("dueDate") as string;
  const startDate = rawStartDate ? new Date(rawStartDate) : new Date();
  const dueDate = rawDueDate ? new Date(rawDueDate) : new Date();

  // Parse Tags
  const rawTags = formData.get("tags") as string;
  const tags = rawTags
    ? rawTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  // Create full Task instance as a child subtask
  const newSubtask = new Task({
    title,
    description,
    priority,
    status,
    startDate,
    dueDate,
    location,
    assignedTo,
    tags,
    parentTask: targetParent,
    subtasks: [],
  });

  targetParent.subtasks.push(newSubtask);
  targetParent.updateNow();
  revalidatePath("/", "layout");
}

export async function updateTaskStatusAction(formData: FormData) {
  const taskId = formData.get("taskId") as string;
  const newStatus = formData.get("status") as TTaskInput["status"];

  const task = findTaskById(mockDatabase.tasks, taskId);
  if (!task) {
    throw new Error(`Task with ID "${taskId}" not found.`);
  }

  if (newStatus === "Completed") {
    task.completeTask();
  } else {
    if (task.completed) {
      task.reopenTask();
    }
    task.updateTask({ status: newStatus });
  }

  revalidatePath("/", "layout");
}
