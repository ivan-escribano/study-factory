# Notes: software architecture

# Kata 1: Complete a task

## 1. An entity is something from the business with its own identity

An entity is a business concept with its own data and rules, written as an object.
**What makes it an entity is identity: it stays "the same one" even when its data changes.**
That is why every entity has an `id`. A value object has no identity: it is just its value.

```
 Task t-1: "Buy bread", not completed
      │  complete()
      ▼
 Task t-1: "Buy bread", completed     ← it has changed, but it is still t-1
```

| | Entity | Value object |
|---|---|---|
| What identifies it | Its `id` | Its value |
| Example | Booking `b-42`, task `t-1` | The email `"ana@mail.com"`, 20 € |
| Are two equal ones the same? | No | Yes: a 20 € bill is worth the same as any other |

> This came from the question: "an entity as such is something real, something from the product, right? Things that are business concepts that have their rules, their attributes, they are, let's say, objects"

A user is only an entity if it has rules or a life of its own in your domain. In bookings,
`userId: string` was enough.

---

## 2. Everything that is not deterministic stays out of the domain

**If I run this twice with the same data, does the same thing come out? If not, that value
comes from outside**, as a parameter or through a port. The domain is deterministic and does
not touch the outside world. It can change its own state, but nothing else.

```
 Task.create("t-1", "Buy bread")    → always the same         ✔ inside
 randomUUID()                       → different every time    ✘ outside
 new Date()                         → different every time    ✘ outside
 Math.random()                      → different every time    ✘ outside
 read a file, call an API           → depends on the world    ✘ outside (port)
```

> This came from the question: "I can't, or I don't know how to, get my brain to say, ok, here you need to pass it as a parameter"

**The detector that never fails: the test.** If you cannot write the `expect` because you do
not know what will come out, something inside should have come from outside:

```ts
const task = Task.create("Buy bread");
expect(task.id).toBe(???);   // ← you don't know which id will come out: the id has to be a parameter
```

| To generate ids | Is it fine? |
|---|---|
| `randomUUID()` (from `node:crypto`) | ✔ standard, does not repeat and cannot be guessed |
| `Math.random()` | ✘ can repeat and can be guessed. Only for things that do not matter |

The use case generates the id and passes it to `create`. It is the same idea as `now`.

It is related to **pure functions**: a pure function is deterministic and also has no side
effects. The domain meets the first, and almost the second (`complete()` changes
`this.completed`).

---

## 3. readonly, private, and when you need a method to read

**`readonly` is for what never changes. `private` is for the state that changes, and it only
changes by going through a method with its rule.** You do not need a getter for everything,
as in Java: `readonly` already lets you read without letting you change.

```
 Does it change after birth?
   no  → readonly         (read directly: task.title)
   yes → private          (changed by a method with its rule: complete())
          └── does anyone outside need to know it?   (the test, the repository, the JSON)
                yes → a method that reads it: isCompleted()
```

> This came from the question: "Why, for example, is one read-only and the other private?" and "is the general rule to always make everything private and then a getter function?"

```ts
task.completed = true;   // ✘ if it were public, anyone skips the rule
task.complete();         // ✔ the only door, with its doorman
```

**`private` is not there to hide the data: it is there so nobody changes it without going
through the rule.** Reading can always be allowed. What you never add is a
`setCompleted(true)`.

Modifiers in the constructor (`readonly id: string`): they declare the attribute and assign
its value in one line. It is the same as declaring it at the top of the class. Without a
modifier, the parameter is not stored.

---

## 4. Inside create there is no this

**`create` is `static`: it runs on the class, when no object exists yet.** `this` means "the
object I was called on", and here there is none. The object is born at the end, in
`return new Task(...)`.

```
 Task.create(...)   → on the CLASS   → data arrives as PARAMETERS
 task.complete()    → on the OBJECT  → data is already in THIS
```

> This came from the question: "why can't I use this inside a create?"

```ts
static create(id: string, title: string) {
  this.title;                        // ✘ whose title? there is no task yet
  title;                             // ✔ the parameter
  return new Task(id, title, false); // ← this is where it is born
}

complete() {
  this.completed;                    // ✔ the one of THIS task
}
```

That is why `complete()` does not receive the id: the task already exists and already has its
id inside.

| | `static` | without `static` |
|---|---|---|
| Called on | The class: `Task.create()` | An object: `task.complete()` |
| | `public` (default) | `private` |
| Called from | Outside and inside | Only inside: helpers |

Inside a `static`, write `Task.` instead of `this.` so you do not get confused.

---

## 5. Constructor or execute: what you connect and what you ask for

A use case has two places to receive things. **The constructor receives the tools (the
ports), which are connected once at startup. `execute` receives the data of each request,
which changes every time.** There is a single instance of the use case for the whole app.

```
 08:00  The cashier arrives. They are given the cash register.   ← constructor
 09:00  Customer 1 brings: bread                                 ← execute
 09:05  Customer 2 brings: milk and eggs                         ← execute
```

| | Constructor | `execute` |
|---|---|---|
| What it is | The tools: the ports | The request data |
| Does it change? | No: it is built once in `main.ts` | Yes: on every request |
| In the kata | `TaskRepository` | The task id |

> This came from the question: "an ID, unless you create another instance, doesn't change, but when you create another instance it does. So that confuses me."

```ts
const completeTask = new CompleteTask(repository);   // once

await completeTask.execute("t-1");                   // many times
await completeTask.execute("t-7");
```

**Typical mistake:** thinking the entity (`Task`) goes in the use case constructor. The
repository goes there; the task is obtained inside `execute`, by asking the repository for it.
The `Task` class is just imported: it is not injected because there is no test version and
production version of it. **Only what changes depending on where it runs is injected.**

For entities it is the other way around: the constructor stores their data, because there is
one instance per task.

| Term | In one line |
|---|---|
| Dependency injection | The tools are passed to you through the constructor; you do not `new` them inside |
| Dependency inversion | Those tools are interfaces (`TaskRepository`), not something concrete (`TaskMemory`) |

---

## 6. Port = interface (WHAT); adapter = class (HOW)

**The port is the contract: what can be asked for, without saying how. The adapter is the
implementation: how it is really done.** The adapter translates the outside into the core's
format, so the core never changes its rules because of a technology.

```
 interface TaskRepository     → the wall socket          (a shape, no wires)
 class TaskMemory             → a device you plug in     (a Map)
 class PostgresTaskRepository → another device           (SQL)
```

> This came from the question: "I got confused in the repository, I put a class instead of an interface. Why an interface here instead of a class?"

The question that decides it: **does this say WHAT is done or HOW it is done?**

| If the port were a class... | Problem |
|---|---|
| It would have a `Map` inside | The core already knows how it is stored |
| Moving to Postgres | Would force changing a file in the core |
| Only a "how" | There is no separate one for tests and for production |

```ts
// domain/ports/task.repository.ts → WHAT
export interface TaskRepository {
  findTaskById(id: string): Promise<Task | null>;
  save(task: Task): Promise<void>;
}

// adapters/task-memory.ts → HOW
export class TaskMemory implements TaskRepository { ... }
```

The use case constructor takes the port, never a concrete adapter. **If a `Map`, SQL or a
`new` shows up in the port file, you have written an adapter.**

**The core changes when the business changes, never when the technology changes.** The adapter
works in both directions: the input one translates HTTP into `execute`, and the output one
translates "save this task" into `map.set` or SQL.
