/*
## Requirements

- Complete a task from its id.
- If the task does not exist, report it with a clear error.
- A completed task is saved as completed.

## Business rules

- A task has a title, and the title cannot be empty.
- A task is born not completed.
- A task that is already completed cannot be completed again.

*/

export class Task {
  constructor(
    readonly id: string,
    readonly title: string,
    private completed: boolean,
  ) {}

  static create(id: string, title: string) {
    if (!title.trim()) throw new Error("Need a title");

    return new Task(id, title, false);
  }

  complete() {
    if (this.completed === true) throw new Error("Task already completed");

    this.completed = true;
  }

  isCompleted(): boolean {
    return this.completed;
  }
}
