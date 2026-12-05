## UI-Only Changes

- If a change only updates frontend UI implementation, styling, or client-side component usage and does not alter PHP behavior, routes, validation, controllers, models, or database logic, do not add or update PHP tests for that change.
- For UI-only changes, verify with frontend-focused checks such as `npx tsc --noEmit`, `npx biome check --write`, and `npx biome lint --fix`.
