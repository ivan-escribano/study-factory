# Katas

Practice after studying a topic with `/study-learn`. A kata turns what you read into
something you do with your hands: design it, build it or fix it. **You write the code**;
the AI writes the statement, asks the questions, gives hints and reviews.

## What a kata is here

An exercise that is **closed** (you know when you are done), **short** (one hour to two days)
and **tied to the guide**: each part practices one or two specific sections.

## The three types

| Type | What you do | Time | Topics |
|---|---|---|---|
| **Design** | You get a case with requirements, draw it (Excalidraw or paper) and defend it | 1-2 h | Architecture, system design |
| **Build** | You put together a small system and check that it works | 1-2 days | System design, hands-on topics |
| **Refactor** | You fix ugly code without breaking its tests | 2-4 h | SOLID, patterns, clean code |

Each topic uses the types that make sense. System design uses design and build; SOLID,
refactor.

## The four levels

Each topic's ideas are ordered **by level**. You normally start a topic at starter and go up.

| Level | How | Size |
|---|---|---|
| **Starter** | **Walked through step by step**: you decide each step and it is written together, line by line. To see the shape once | One action end to end (1 entity, 1 use case, 1 test) |
| **Beginner** | Alone, with hints close by and a reference to copy | Few pieces, no surprises |
| **Intermediate** | Alone, with hidden hints | Several pieces and some open decision |
| **Advanced** | Alone, no hints, justifying decisions (ADR) | External failures, concurrency, changing requirements |

## How ideas are proposed

Never a single proposal. For each topic, **3 ideas per level** (12 in total), grouped by
level from starter to advanced and numbered 1 to 12.

- **Independent:** each idea stands on its own. It does not reuse code or domain from katas
  already started, unless asked.
- **Varied:** within a level, each idea practices something different (a new piece, a
  different type or a different domain).

Each idea, in this order:

1. **Title** (`### N. Title`).
2. **Description** (one or two paragraphs): what gets built or designed, the concrete rules,
   what the hard part is and what you learn by finishing it. Lists when there are rules or
   steps.
3. **ASCII diagram or table**, only if it helps to see it (the pieces, a before and after, a
   flow).
4. **Closing table** with type, importance (high, medium or low: how much it is used in real
   work) and time:

   | Type | Importance | Time |
   |---|---|---|
   | Build | High | 1 h |

At the end, **one recommendation** of where to start. The learner picks one, or mixes two.

## What each kata looks like

Each chosen kata has its statement in `<topic>/katas/catalog/NN-<name>.md`.

1. **Frontmatter:** type, level, importance, time, guide sections it practices, status and
   dates.
2. **Statement** as a real assignment: the context, today's problem and what is asked. In
   design katas, like an interview: how many users there are and how many are expected.
3. **Situation, requirements, business rules, numbers, out of scope and deliverables.**
4. **Steps**, each with its time and **the question that unlocks it**, taken from the topic's
   notes. In design katas: clarify requirements, do the math, draw, find bottlenecks and
   single points of failure, and explain what you give up.
5. **Done when:** checks you can run yourself (a test, a `grep`, turning something off and
   seeing it still works).
6. **Reference:** what to look at if you get stuck (a note, a finished project).
7. **Hints** folded in a `<details>` at the end. The solution only if asked.

By type:

- **Design:** you hand in a screenshot or a link to the drawing.
- **Build:** one language (TypeScript by default). Anything needed (databases, Redis, Nginx)
  comes up with `docker-compose.yml`, nothing installed by hand.
- **Refactor:** ugly starting code with passing tests; you fix it by applying the topic and
  the tests stay green.

## The review

Reviewed **against the topic's concepts**, not as a general code review. Same format as the
recap:

- What is right
- What to fix (3 at most)
- What is missing from the essentials
- Verdict

For design katas, show **one possible solution** afterwards, not "the right one".

## Links: none gets lost

Every link that comes out of a kata (a published page, a drawing, a repository) is written
**when it is created**, in the «Links» section of the topic's katas `README.md`:

| Kata | What it is | Link |
|---|---|---|
| 1. Complete a task | Notes in the guide | https://... |

The topic's guide always goes on the first line of that README.

## Folders

```
$STUDY_HOME/<topic>/katas/
├── README.md              guide link, ideas by level, in progress, links
├── catalog/               one statement per chosen kata (NN-<name>.md)
└── done/<kata>/           the code or the design of each kata, with its REVIEW.md
```
