import type { Task } from "../task.js";

export interface TaskRepository {
  findTaskById(id: string): Promise<Task | null>;
  save(task: Task): Promise<void>;
}
