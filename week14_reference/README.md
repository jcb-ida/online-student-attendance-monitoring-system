# Week 14 Initial Web Design — Online Student Attendance System (PARSU)

Updated to match the final web app and sitemap.

## Folder contents
- `database/schema.sql`, `database/seed.sql`: MySQL/MariaDB schema (10 tables) and sample data matching the app: 20 sections, 600 students, 58 instructors, 58 subjects, 290 classes. No passwords are seeded.
- `docs/01-brief.md`: one-page project brief.
- `docs/02-crud-map.md`: CRUD mapping, field/control lists and prototype coverage.
- `docs/03-sitemap.png` (+ `.drawio`, `.svg`): sitemap.
- `docs/03-user-flow.png` (+ `.drawio`, `.svg`): sign-in and attendance flow.
- `docs/04-wireframes/`: low-fidelity wireframes of the current screens.
- `docs/05-style-guide.md`: colours, dark mode, components.
- `docs/06-final-screens/`: screenshots of the app (desktop and phone).
- `docs/ERD_Crows_Foot.png`: ERD drawn from `schema.sql`.
- `prototype/index.html`: the web app (one file: HTML, CSS, JavaScript).
- `prototype/archive_static_v1/`: the first static HTML/CSS pages, unchanged.

## Run the prototype
Open `prototype/index.html` in a browser. It opens on **Instructor sign in**: pick a name and, the first time, create a password (8 or more characters). The **Admin** menu has its own password, created the same way. Data and passwords are saved only in that browser.

## Load the database
Run `schema.sql`, then `seed.sql` (phpMyAdmin: Import; or `mysql -u root -p < schema.sql`). **`schema.sql` drops and recreates the database.**

## Pages
| Menu | Purpose | Sign-in |
|---|---|---|
| Today | Dashboard with the current day's classes | Instructor or admin |
| Class | Mark each student Present / Late / Absent / Excused | Instructor (own classes) or admin |
| Records | Filter and edit attendance | Instructor (own classes) or admin |
| Reports | Attendance rate per student | Instructor (own classes) or admin |
| My Week | Weekly schedule | Instructor or admin |
| Schedules | Timetable of all classes | None |
| Admin | Students, instructors, subjects, schedules, backup | Admin |

## Known limits
- **Static pages:** the original brief says static HTML/CSS only. `prototype/index.html` uses JavaScript; the static version is in `prototype/archive_static_v1/`. Submit whichever your instructor allows.
- **Security:** sign-in runs only in the browser and can be bypassed with developer tools. The PHP version must check passwords and class ownership on the server.
- **First sign-in:** until an instructor creates a password, anyone can create it.
- **Prototype and database are not connected:** the app does not read from MySQL yet.
- **Deleting a student:** the app also deletes that student's records; the schema blocks this (`ON DELETE RESTRICT`). Decide which rule to keep before writing the PHP.

## Data caveat
All names and records are demonstration data. Do not replace them with real student data in public screenshots.

## GitHub setup
Create a repository named `online-student-attendance-system`, upload this folder's contents, and commit.
