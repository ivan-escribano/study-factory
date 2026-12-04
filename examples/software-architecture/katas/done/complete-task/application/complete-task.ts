import type { TaskRepository } from "../domain/ports/task.repository.js";
import type { Task } from "../domain/task.js";

export class CompleteTask {
  constructor(private taskRepository: TaskRepository) {}

  async execute(id: string): Promise<Task> {
    // 1. GET the task: it talks to the port, so it needs await
    const task = await this.taskRepository.findTaskById(id);

    if (!task) {
      throw new Error(`Task ${id} not found`);
    }

    // 2. DECIDE: the "do not complete twice" rule is applied by Task, not by this file
    task.complete();

    // 3. SAVE the change
    await this.taskRepository.save(task);

    // 4. RETURN the task: the caller decides what to show
    return task;
  }
}
