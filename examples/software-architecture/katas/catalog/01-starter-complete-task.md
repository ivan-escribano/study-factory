---
type: build
level: starter (guided, step by step)
importance: high
time: 1 h
guide points: Hexagonal, Clean (use case), The dependency rule
status: specified
created: 2026-11-30
specified: 2026-11-30
---

# Complete a task

## Statement

A small team writes its tasks in a list. Today anyone can mark a task as done twice, or
complete a task that does not exist, and nobody notices. You are asked for the core of a task
app with **a single action**: complete a task.

It is the smallest hexagonal architecture there is: one entity, one port, one use case, one
in-memory adapter and the tests that prove it. There is no Express, no database, no dates.
What matters is seeing how each piece fits and in what order they are built.

You do it guided. You decide each piece by answering the questions in your notes
(`~/study/<topic>/notes.md`), and we write it together line by line.

## Situation

A task list where something can be completed twice, or something that does not exist can be
completed. The core is requested, with a single action, tested without anything from outside.

## Requirements

- Complete a task from its id.
- If the task does not exist, report it with a clear error.
- A completed task is saved as completed.

## Business rules

- A task has a title, and the title cannot be empty.
- A task is born not completed.
- A task that is already completed cannot be completed again.

## Out of scope

Creating, deleting or editing tasks, users, dates, Express and a real database. In the tests,
tasks are put directly into the in-memory repository.

## Deliverables

- The code in `~/study/<topic>/katas/done/complete-task/`.
- The tests green with `npm test`.

## Steps

Each step starts with the question that unlocks it.

1. **`Task` entity** (15 min). *What data does a task need to be born, and which state
   changes?* Write the constructor (the snapshot), `create` (birth, with the title rule) and
   `complete()` (during its life, with the rule of not completing twice).
2. **Domain tests** (10 min). Only `Task.create` and `complete()`, nothing else.
3. **`CompleteTask` use case** (10 min). *What can I be asked for and what do I give back?*
   Write the steps as comments inside `execute` before writing code.
4. **`TaskRepository` port** (5 min). *What am I missing that the user does not give me? Who
   has it? What sentence would I say to them?* Each sentence is a method.
5. **`InMemoryTaskRepository` adapter** (10 min). A `Map` that implements the port.
6. **Use case test** (10 min). Build the use case with the in-memory repository, put a task
   in, complete it and check it was saved as completed.

```
 Test ──▶ CompleteTask ──▶ TaskRepository ◀── InMemoryTaskRepository
                  └──▶ task.complete()
```

## Done when

1. Does `npm test` pass?
2. Does `Task` do its job without knowing the repository? (`domain/task.ts` imports nothing
   from `ports/` or `adapters/`)
3. Is the "already completed" `if` in the entity and not in the use case?
4. Does the use case receive the repository through the constructor and never `new` an
   adapter?
5. Could you explain in your own words what each of the five pieces does?

## Reference

- A finished room-booking project (for example `done/room-booking/` in your workspace): the
  same shape, bigger. Look at `domain/booking.ts`, `application/cancel-booking.ts` and
  `adapters/out/in-memory-booking.repository.ts`, which are exactly the three pieces of this
  kata.
- `~/study/<topic>/notes.md`: the questions for finding use cases and ports.

<details><summary>Hints</summary>

- The task state only changes with `complete()`: it is `private`, and it is read with a
  method like `isCompleted()`.
- `create` does not receive whether it is completed: it is born not completed.
- `CompleteTask` has the same shape as `CancelBooking`, without clock or calendar: get,
  decide, save and return.
- The repository needs two methods: one to get the task and one to save it.

</details>
