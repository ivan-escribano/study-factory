# Software architecture katas

Topic guide: <your published guide URL>
(source in `~/study/software-architecture/`)

## Starter level: guided, step by step

### 1. Complete a task

A minimal task list with a single action: mark a task as completed. You will build:

- a `Task` entity with one rule: a task that is already completed cannot be completed again;
- a `CompleteTask` use case that finds the task, completes it and saves it;
- an in-memory repository made with a `Map`;
- a test that ties it all together.

It is the smallest hexagonal architecture there is. We do it together so you can see how each
piece fits before moving on to something bigger.

```
 Test ──▶ CompleteTask ──▶ TaskRepository ◀── InMemoryTaskRepository
                  └──▶ task.complete()
```

| Type | Importance | Time |
|---|---|---|
| Build | High | 1 h |

### 2. Add points to a customer

A loyalty card: each purchase adds points, and 100 points can be redeemed for a discount.
There is a `LoyaltyCard` entity with two rules:

- you cannot add negative points;
- you cannot redeem without enough balance.

There are also two use cases, `AddPoints` and `RedeemReward`. We do it together. It is almost
the same as 1, but with two actions, so you see that the second one goes much faster because
you already know the shape.

| Type | Importance | Time |
|---|---|---|
| Build | High | 1 h |

### 3. Register a user

A sign-up with name and email that adds a new piece: the **value object**. The email is not
just any `string`. It is an `Email` class that checks the format when it is created, so a
badly written email cannot exist inside the system. The `RegisterUser` use case creates the
email, asks the repository whether someone already has it, and saves the user. We do it
together, and you will see the difference between a rule that lives in a value object and one
that needs to look at stored data.

```
 "ana@mail"     ──▶ Email.create() ──✘ invalid format
 "ana@mail.com" ──▶ Email.create() ──✔ ──▶ already exists? ──▶ save
```

| Type | Importance | Time |
|---|---|---|
| Build | High | 1 h |

### 4. Book a room (starter version)

The booking kata reduced to the minimum: a single action, **book**, with three simple rules
that the booking checks when it is created:

- the end has to be after the start;
- you cannot book in the past;
- there has to be at least one person.

You will build:

- a `Booking` entity with its `create`;
- two ports: a repository to save and a clock to know the time;
- a `BookRoom` use case;
- an in-memory repository;
- a test that books and checks it was saved.

We do it together, step by step: you decide each piece and we write it line by line. Left
out: the room, capacity, 30-minute blocks, overlap, cancelling, availability and the external
calendar. All of that is the intermediate version
(`catalog/02-intermediate-room-booking.md`), and you add it once this one works.

```
 Test ──▶ BookRoom ──▶ Clock             what time is it?
              │   ──▶ Booking.create()   is it allowed?
              └──▶ BookingRepository     save it ◀── InMemoryBookingRepository
```

| Type | Importance | Time |
|---|---|---|
| Build | High | 1-2 h |

---

## Beginner level: alone, with the reference next to you

### 5. Minimal library

A library that lends and returns books, with two rules: a member cannot have more than three
books at once, and a loan lasts 14 days. You do it alone, but with a reference note open (for
example a `01-hexagonal-reference.md` note in your own notes), because it uses exactly that
shape. The idea is not to invent anything, but to repeat the full structure without help:

- entity;
- ports;
- two use cases;
- in-memory adapter;
- tests.

If you get stuck, the answer is in the reference.

| Type | Importance | Time |
|---|---|---|
| Build | High | 2-3 h |

### 6. Vote in a poll

A poll with several options, a closing time and three actions: create the poll, vote and see
the results. It has three rules:

- each user votes only once;
- you cannot vote for an option that does not exist;
- after the closing time you can no longer vote.

The last one forces you to ask for the time through a port (`Clock`) instead of using
`new Date()`. It has a single entity and no rule that crosses several pieces of data, so you
practice the shape without the hard part.

| Type | Importance | Time |
|---|---|---|
| Build | High | 2-3 h |

### 7. Change the database without touching anything else

I give you a small finished project, with its tests green, that stores data in memory. Your
job is to add a Postgres adapter and switch to it only in `main.ts`. If the architecture is
right, the use cases and the domain are not touched and the tests keep passing. It is the
practical proof of what ports are for.

```
 BEFORE                              AFTER
 main.ts → InMemoryRepository        main.ts → PostgresRepository
 use cases: unchanged                use cases: unchanged
```

| Type | Importance | Time |
|---|---|---|
| Refactor | High | 1-2 h |

---

## Intermediate level: alone, with hidden hints

### 8. Cart with stock

A shopping cart for an online store. You can add products, change quantities and confirm the
order, with these rules:

- at most 10 units of the same product;
- you cannot confirm an empty cart;
- when confirming, there cannot be more units than what is left in stock.

The last one is the hard one, because it looks at two things at once: the cart and the
warehouse. You will have to decide where that check lives, and what happens if two people buy
the last unit at the same time.

| Type | Importance | Time |
|---|---|---|
| Build | High | 1-2 days |

### 9. From fat service to domain

I give you a 300-line `OrderService` where everything is mixed: it validates, calculates
prices, applies discounts and saves to the database. It is what you will find in many
companies. Your job is to move the business rules into entities (`Order`, `OrderLine`) and
leave the service with only the steps, without breaking the tests. When you finish you will
see, in your own code, the difference between application logic and business rules.

| Type | Importance | Time |
|---|---|---|
| Refactor | High | 3-4 h |

### 10. The bounded contexts of an online store

An online store with catalog, cart, payments, shipping and customer support. You have to draw
in Excalidraw which bounded contexts exist and what "product" means in each one. For the
catalog, a product has photos and a description; for shipping, weight and dimensions. You
also decide how they communicate with each other. There is no code: it is about thinking
where the borders of the business are.

| Type | Importance | Time |
|---|---|---|
| Design | Medium | 1-2 h |

---

## Advanced level: alone, no hints, with an ADR

### 11. The payment provider that fails

A store that charges through an external payment provider. That provider sometimes takes 30
seconds and sometimes does not answer, and you have to decide what happens in each case:

- do you retry?
- does the order stay "pending" until you know?
- what if the charge went through but the response was lost?

No option is free: charging twice or not charging are the two possible failures. You write
the decision in an ADR, with the alternatives you discarded and why.

```
 Store ──▶ PaymentGateway (port) ◀── Fake Stripe that fails 1 in 3
                │
                ├── answers ✔     → order paid
                ├── error ✘       → ?
                └── no answer     → ?
```

| Type | Importance | Time |
|---|---|---|
| Build | High | 1 day |

### 12. CQRS in payments

An order system where you write on one side and read on the other. Paying an order goes
through a command, a handler and the aggregate, and emits an event. That event updates a read
model, which is what the "my orders" screen uses. You will see eventual consistency in
practice: right after paying, the list may take a moment to show it, and you will have to
decide whether that is acceptable.

```
 WRITE  PayOrder ──▶ handler ──▶ Order (aggregate) ──▶ OrderPaid event
                                                              │
 READ   GetOrders ◀── read model ◀──── projection ◀──────────┘
```

| Type | Importance | Time |
|---|---|---|
| Build | Medium | 2 days |

### 13. Split a monolith

A monolith with users, orders, payments and notifications, and a team that wants to move to
microservices. You have to decide:

- which module leaves first;
- which one should never leave;
- what breaks when you separate them: transactions, queries that cross modules, deployments.

You draw it and defend it in an ADR. Often the right answer is "not yet".

| Type | Importance | Time |
|---|---|---|
| Design | Medium | 2 h |

---

## Recommendation

Start with **1** or **4**, and move up a level in order. If one feels easy, jump to the next;
if you get stuck, go back to one from the previous level.

## In progress

- **1. Complete a task:** just started, guided step by step.

## References

A kata can point to a "reference": a finished solution or a note you read alongside it.
Examples of what that can look like in your own workspace:

- `~/study/<topic>/katas/done/room-booking/`: a finished, commented version of the
  intermediate room-booking kata, with all the pieces (domain, ports, use cases, in-memory
  and Postgres adapters, Express, CLI, tests and an ADR) and a `README.md` saying in which
  order to read it.
- A note such as `01-hexagonal-reference.md`: the same shape in another domain (library).

## Links

| Kata | What it is | Link |
|---|---|---|
| All | Topic guide, with "Your notes" from the katas | <your published guide URL> |
