# Test task

A single page application with a table disolaying data. The data can be filtered, and the availability statuses of each data set.

Tech stack: React + TypeScript.

# How to run:

To install, run

```bash
yarn install
```

To start the serve, run.

```bash
yarn dev
```

# Key design decisions:

- useFilter custom hook holds state + persistence, and handles filtering without mutating the reducer data which is the single source of truth.

- Reducer handles rule logic to ensure predictable updates, and do bookkeeping.

- Explicit status buttons (instead of cycling for instance) for sanity and UX freedom, really.

- Added currying for making functions reusable and flexible for use cases like auth, permission-related H.O.Cs
