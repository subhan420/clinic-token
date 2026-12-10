# tasks.md: small steps in order

Each task has a rule reference and a check. Complete one task, then stop for review before starting the next.

- [ ] Task 1 (R1–R7): Review and approve `spec.md`, `plan.md`, and this task list; resolve any unclear rules before implementation. Check: the written scope and sequence match the clinic brief and your decisions.
- [ ] Task 2 (R1–R5): Implement the clinic data and `createClinic`, `book`, `cancel`, `callNext`, and `getTokens` functions in `logic.js`. Check: the provided T1–T8 tests pass, with any additional logic tests added after them.
- [ ] Task 3 (R1–R6): Build the page structure and controls in `index.html`, and implement the interface behavior in `ui.js`. Check: booking accepts Pakistani local `03XXXXXXXXX` and international E.164 numbers except `+92`, and rejects other formats with a clear message, and cancellation, calling next, token statuses, and messages work in the browser.
- [ ] Task 4 (R7): Load and save token data through localStorage in `ui.js`. Check: successful changes remain after refresh, and failed actions do not change saved data.
- [ ] Task 5 (R1–R7): Review edge cases and the complete user flow. Check: the daily limit, duplicate waiting phone, invalid actions, token order, cancellation, empty waiting list, and refresh behavior work as specified.



