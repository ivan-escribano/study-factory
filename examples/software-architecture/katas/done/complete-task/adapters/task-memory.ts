import type { TaskRepository } from "../domain/ports/task.repository.js";
import type { Task } from "../domain/task.js";

export class TaskMemory implements TaskRepository {
  private tasks = new Map<string, Task>();

  async findTaskById(id: string) {
    return this.tasks.get(id) ?? null;
  }

  async save(task: Task) {
    this.tasks.set(task.id, task);
  }
}
