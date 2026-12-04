# Review: software-architecture

Covered: guide, notes 1-6, recap, kata 1

| # | Question | Source | Box | Due |
|---|---|---|---|---|
| 1 | A `Task` and a `TaskTitle`: which one is an entity and which a value object? How do you tell? | note 1 | 3 | 2027-01-10 |
| 2 | Your `Task.complete()` calls `new Date()` inside. What is wrong with that, and where does the date come from instead? | note 2 | 2 | 2026-12-14 |
| 3 | Why can you not use `this` inside a static `create` method? What do you use instead? | note 4 | 1 | 2026-12-08 |
| 4 | In `CompleteTask`, what goes in the constructor and what goes in `execute`? Why? | note 5 | 2 | 2026-12-11 |
| 5 | Draw from memory, in ASCII, the port and the adapter for saving tasks. Which one is the interface? | note 6 | 1 | 2026-12-07 |
| 6 | A service imports the Postgres class directly. Which rule does it break, and how do you fix it? | guide e2 | 1 | 2026-12-07 |
| 7 | Your team says "we use hexagonal, so we need microservices". What is the mistake? | recap | 2 | 2026-12-12 |
| 8 | Spot the bug: `complete() { this.done = true; }` in a task that is already done. What rule is missing? | kata 1 | 3 | 2027-01-05 |
