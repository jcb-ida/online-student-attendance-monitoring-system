# Individual Reflection — [Your full name]

> Edit the bracketed parts before submitting. Keep the final reflection between 200 and 300 words and make sure it describes your own work truthfully.

For the final project, our group developed the Online Student Attendance Monitoring System using React, an Express API, and PostgreSQL hosted through Supabase. We used `attendance_records` as the main table because it stores the attendance result for a particular student and class meeting. The application allows a user to view, search, filter, add, inspect, edit, and delete attendance records. It also uses lookup endpoints so the form and list can show student, section, subject, and meeting information instead of displaying database IDs alone.

My contribution to the project was [describe the exact pages, components, API routes, database work, testing, documentation, or deployment tasks you personally completed]. One important part I learned was that validation must happen on the server as well as in the browser. The API checks the selected IDs, attendance status, remarks length, and whether the student belongs to the section connected to the selected class meeting. SQL values are passed through PostgreSQL placeholders rather than being joined into query strings.

The hardest bug I personally encountered was [describe the real bug you encountered]. I investigated it by [explain the actual steps you took], and fixed it by [describe the change]. I verified the fix by [state the test you actually performed].

If I could improve the project further, I would [state a realistic improvement, such as role-based authentication, instructor ownership checks, roster-based attendance entry, stronger automated tests, or improved reporting]. My estimated contribution to the group was [__%]. The other member or members contributed [describe each person's actual work and estimated percentage]. This project helped me understand how the React interface, Express routes, validation, SQL queries, and relational database constraints work together in a full-stack application.
