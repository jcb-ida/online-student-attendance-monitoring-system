# What changed since the two reflections were written
Notes to use if you need to update them in your own words.

- The app has instructor and admin sign-in; each instructor sees only their own classes.
- The schema now has 10 tables: added `administrators`, `instructors.password_hash`, `subjects.units`.
- The section mismatch is resolved: app and seed both use 20 sections (1A to 4E).
- The admin pages now exist in the prototype.
- Instructor profile pictures were removed.
- Added My Week, Schedules, a current-day class list and Back to dashboard buttons.
- Still to do: connect PHP to MySQL and check sign-in and class ownership on the server.
