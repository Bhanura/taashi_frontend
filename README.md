## Module

**Core Time Management Engine**

## Objective

Provide a structured system for users to manage standalone tasks, recurring routines, and multi-task projects, featuring automated task generation and dynamic priority scoring.

---

# 1. Database Architecture (The Models)

We will use three distinct collections in MongoDB.

## Projects Collection

* `id`: Unique identifier.
* `user_id`: The owner of the project.
* `title`: Project name.
* `description`: Scope of work.
* `deadline`: Final due date.
* `health_score`: Float (calculated dynamically).

---

## Routines Collection (The Blueprint)

* `id`: Unique identifier.
* `user_id`: The owner of the routine.
* `title`: Name of the habit/routine.
* `rrule_string`: Industry-standard recurrence rule (e.g., `FREQ=WEEKLY;BYDAY=MO,WE,FR`).
* `start_date`: When the routine begins.
* `end_date`: When the routine permanently stops (optional).

---

## Tasks Collection (The Action Items)

* `id`: Unique identifier.
* `user_id`: The owner of the task.
* `title`: What needs to be done.
* `deadline`: Exact date and time it is due.
* `status`: String (`"Pending"`, `"Completed"`, `"Missed"`).
* `project_id`: (Optional) Links task to a Project.
* `routine_id`: (Optional) Links task to a Routine blueprint.

---

# 2. Core Business Logic

## The Spawner Engine

When a Routine is created, the backend uses an RRULE parser to calculate the future dates and instantly "spawns" individual Task documents in the database for a set horizon (e.g., the next 30 days).

---

## Dynamic Priority (Health Score)

### Formula

```text
(Completed Tasks / Total Project Tasks) / (Days Passed / Total Project Days)
```

### Tiers

| Health Score | Status                 |
| ------------ | ---------------------- |
| > 1.0        | Green / Safe           |
| 0.8 - 1.0    | Yellow / Warning       |
| < 0.8        | Orange / High Priority |
| < 0.5        | Red / Critical         |
|              |                        |
