// lib/mockDb.ts
import { Task } from "@/classes/Task.model";

export const mockDatabase: { tasks: Task[] } = {
  tasks: [],
};

export function findTaskById(tasks: Task[], targetId: string): Task | null {
  for (const task of tasks) {
    if (task.id === targetId) {
      return task;
    }
    if (task.subtasks && task.subtasks.length > 0) {
      const foundInSubtasks = findTaskById(task.subtasks, targetId);
      if (foundInSubtasks) {
        return foundInSubtasks;
      }
    }
  }
  return null;
}
