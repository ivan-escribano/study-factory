---
type: build
level: intermediate
difficulty: medium
time: 1-2 days
guide points: The dependency rule, Hexagonal, Clean (use case), Choose and write it down
status: done as a reference (finished and commented)
created: 2026-11-24
specified: 2026-11-24
---

# Hexagonal from scratch: room booking

## Statement

A company has 6 meeting rooms and books them in a shared spreadsheet. Every week two people
end up in the same room at the same time, and nobody knows who booked first. You are asked
for an API to book rooms, cancel bookings and see which slots are free in a room on a given
day.

The business rules are few but strict. A room cannot have two bookings that overlap, not even
by a minute. Bookings come in 30-minute blocks, between 08:00 and 20:00, and last at most 4
hours. You cannot book in the past, and the room has to have space for all the attendees. Only
the person who made the booking can cancel it, and only before it starts.

Every booking also has to show up in the company calendar. That calendar is an external
service you do not control and that sometimes fails. It is not decided today what happens to
the booking when the calendar does not respond: you decide that and write it down.

The company does not know yet whether it will use Postgres or the database they already have,
and in a few months they also want to book from an internal bot. So the business cannot
depend on any of those pieces. Your job is to build the API in hexagonal architecture, in
TypeScript with Express, so that changing the database, the calendar or the way in touches
only one adapter and `main.ts`. You do not need to do login (the user arrives in a header),
nor a frontend, nor email notifications.

## Situation

6 rooms booked in a spreadsheet, with duplicate bookings every week. An API is requested to
book, cancel and see free slots, that does not depend on the database or the calendar.

## Requirements

- Book a room: `POST /bookings`.
- Cancel a booking: `DELETE /bookings/:id`.
- See free slots of a room on a day: `GET /rooms/:id/availability?date=`.
- Every booking is copied to the company calendar.

## Business rules

- Two bookings of the same room do not overlap.
- 30-minute blocks, between 08:00 and 20:00, at most 4 h.
- Nothing in the past.
- Attendees at most equal to the room capacity.
- Only the person who booked can cancel, and before it starts.

## Numbers

- 6 rooms, with capacities of 4, 4, 6, 8, 12 and 20 people.
- The external calendar fails 1 in 5 calls and takes up to 2 s.

## Out of scope

Login (the user arrives in the `x-user-id` header), frontend, emails, recurring bookings.

## Deliverables

- The repository with the code and the tests.
- A `docker-compose.yml` with Postgres.
- An ADR: what happens to the booking when the calendar fails.

## Steps

1. **Domain** (2-3 h): entities and rules, with tests that only use `new`.
2. **Use cases and ports** (2-3 h): `BookRoom`, `CancelBooking`, `GetAvailability`, with the
   output ports and in-memory adapters.
3. **REST entry** (1-2 h): the Express controller as an input adapter.
4. **Postgres** (2-3 h): a second repository adapter. You switch in `main.ts`.
5. **Calendar** (2 h): a fake adapter that fails 1 in 5 times. Decide what to do and write
   the ADR.
6. **Second entry** (1 h): a CLI (`npm run book -- --room 3 ...`) that calls the same use
   cases.

## Done when

1. Do the use case tests pass without starting Express or Postgres?
2. Does moving from memory to Postgres touch only `main.ts`?
3. Does anything inside `domain/` or `application/` import `express`, `pg` or `adapters/`?
   (a `grep` must return 0)
4. Do REST and CLI book with the same use case, without repeating logic?
5. Where does the overlap rule live, and why there?
6. What happens to the booking if the calendar fails? (the answer is in your ADR)

## Reference

A complete hexagonal project in another domain (for example a library loans note such as
`01-hexagonal-reference.md` in your own notes). Copy the shape, not the answers.

<details><summary>Hints</summary>

- Point 3 of the guide (hexagonal): the table of the five pieces and the paper test.
- Two slots overlap if `startA < endB && startB < endA`.
- The current time is an external dependency: pass it as a `Clock` port, or as a parameter,
  so you can test "you cannot book in the past".
- If two people book at the same time, the in-memory check is not enough. A constraint in
  Postgres (`EXCLUDE` with `tstzrange`) is the safety net.
- For the calendar there are three typical options: fail the booking, save it and retry
  later, or save it marked as "pending sync".

</details>
