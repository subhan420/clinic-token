# spec.md: WHAT we are building

## Goal
Give a small clinic a simple page to issue patient token numbers and call patients in order, reducing crowding and arguments at the desk.

## Features
- Book a token using a patient's name and phone number.
- Cancel a token that is still waiting.
- Call the next waiting patient.
- Show every token and its status: waiting, called, or cancelled.
- Keep the day's token data after the page is refreshed using localStorage.

## Rules
- R1: A booking requires a non-empty name and a phone number in Pakistani local mobile format `03XXXXXXXXX`, or an international E.164 format number from another country: `+` followed by 8 to 15 digits, with the first digit after `+` from 1 to 9. Pakistani numbers using `+92` are not accepted. New token numbers start at 1 and increase by 1; numbers are not reused during the day.
- R2: A phone number may have only one waiting token at a time. Once its token is called or cancelled, that phone number may book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count toward the limit; called tokens do count. The limit may be supplied to the logic for testing, with 20 as the normal default.
- R4: Only a waiting token can be cancelled. A cancelled token number is never reused.
- R5: “Call next” selects the lowest-numbered waiting token and changes its status to called.
- R6: A refused action, or calling when nobody is waiting, must leave data unchanged and return/show a clear message.
- R7: Token data remains available after refreshing the page for this one-day version.

## Edge cases
- Missing or whitespace-only name or phone, or a phone number outside the allowed formats, including Pakistani numbers entered with `+92`: refuse booking with a clear message and make no changes.
- A phone number already attached to a waiting token: refuse the duplicate booking and make no changes.
- Booking when the daily limit has been reached: refuse with a clear message and make no changes.
- Cancelling a missing token or a token that is not waiting: refuse with a clear message and make no changes.
- Calling when no token is waiting: refuse with a clear message and make no changes.
- Saved data that cannot be read: handle it without crashing; show a clear message and keep the page usable. Do not silently overwrite valid data as part of a failed action.
- After cancellation, the next booking uses the next new number, not the cancelled number.

## Not included
- Login or multiple staff accounts.
- SMS or other patient notifications.
- Automatic new-day reset or date-based history. This version is for one day only.
- Server, database, or network synchronization.

## Change log
- Version 1: first version based on client-brief.md.



