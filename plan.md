# plan.md: HOW we will build it

## Files
- `index.html`: page structure for booking, cancellation, calling the next patient, messages, and the token list.
- `ui.js`: connect page controls to the logic, validate submitted phone numbers as Pakistani local `03XXXXXXXXX` or international E.164 format (`+` and 8 to 15 digits) excluding `+92` numbers, render tokens and messages, and load/save token data with localStorage.
- `logic.js`: implement the clinic rules only; it must not read or change the page or localStorage.
- `tests.html`: provided browser page for running the logic tests.
- `tests.js`: keep the provided T1–T8 tests unchanged and add project-specific tests after them.
- `test-tool.js`: provided test helpers; do not change.

## Data
- The logic works with a list of token records. Each record has `token` (number), `name` (string), `phone` (string), and `status` (`waiting`, `called`, or `cancelled`).
- Persist the token list in localStorage as JSON. On page load, read the saved list and pass it to `createClinic`.
- Use the highest existing token number plus one for the next token, even if the highest-numbered token was cancelled. With no saved tokens, the next token is 1.
- The normal clinic limit is 20. Allow a limit and saved tokens to be passed into `createClinic` for testing.

## Functions
- `createClinic({ limit, tokens })`: create the rule handler; default the limit to 20 and accept saved tokens when supplied.
- `book({ name, phone })`: enforce R1, R2, and R3; return `{ ok: true, token }` when accepted or `{ ok: false, error }` when refused.
- `cancel(token)`: enforce R4; return `{ ok: true }` or `{ ok: false, error }`.
- `callNext()`: enforce R5 and R6; return the called token or a clear refusal.
- `getTokens()`: return the current token records for display.
- `ui.js` event handlers: accept Pakistani local mobile numbers in `03XXXXXXXXX` format or international E.164 numbers (`+` and 8 to 15 digits) from other country codes, excluding `+92`, call logic functions, display clear success/error messages, refresh the visible list, and save updated tokens after successful changes to localStorage. Failed actions do not save or change state.

## How we will test
- Run the provided T1–T8 checks in `tests.html` against `logic.js`.
- Add checks for missing name/phone, cancelling a missing or non-waiting token, calling from an empty waiting list after cancellations, the default limit of 20, persistence-compatible saved tokens, and actions that must not mutate state when refused.
- Manually check that the page books, cancels, calls next in token order, displays statuses and messages, and restores data after refresh.



