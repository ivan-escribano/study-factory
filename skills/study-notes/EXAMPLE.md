## 5. Constructor or execute: what you plug in and what you ask for

A use case has two places to receive things. **The constructor receives the tools (the
ports), which are plugged in once at startup. `execute` receives the data of each request,
which changes every time.** There is a single instance of the use case for the whole app.

```
 08:00  The cashier arrives. They get the till.     ← constructor
 09:00  Customer 1 brings: bread                    ← execute
 09:05  Customer 2 brings: milk and eggs            ← execute
```

| | Constructor | `execute` |
|---|---|---|
| What it is | The tools: the ports | The request data |
| Does it change? | No: wired once in `main.ts` | Yes: on every request |
| In the kata | `TaskRepository` | The task id |

> This came from the question: "an ID doesn't change unless you create another instance, but when you create another instance it changes. That's what confuses me."

```ts
const completeTask = new CompleteTask(repository);   // once

await completeTask.execute("t-1");                   // many times
await completeTask.execute("t-7");
```

**Common mistake:** thinking the entity (`Task`) goes in the use case constructor. The
repository goes there; the task is fetched inside `execute`, by asking the repository. For
entities it is the other way round: the constructor stores their data, because there is one
instance per task.

---
