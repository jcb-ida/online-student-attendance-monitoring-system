# CRUD Map

| Table | C | R | U | D | Pages | Who / reason |
|---|---|---|---|---|---|---|
| `sections` | ✓ | ✓ | ✓ | — | Admin: sections list/form; R for selectors | referenced by students and offerings; restrict delete while used |
| `students` | ✓ | ✓ | ✓ | — | Admin: student list/form/detail; Instructor: R for assigned classes | Keep student history; deactivate/retire rather than hard-delete once referenced |
| `instructors` | ✓ | ✓ | ✓ | — | Admin: instructor list/form; Instructor: R own profile/assignments, U own password | Keep historical offerings intact |
| `administrators` | ✓ | ✓ | ✓ | — | Admin sign-in and password change | created once at setup |
| `subjects` | ✓ | ✓ | ✓ | — | Admin: subject list/form; Instructor: R | Keep referenced subject history |
| `rooms` | ✓ | ✓ | ✓ | — | Admin: room list/form; Instructor: R schedules | Avoid deleting rooms referenced by schedules |
| `class_offerings` | ✓ | ✓ | ✓ | — | Admin: offerings list/form; Instructor: R assigned offerings | Cascades schedules/session data per schema; handle carefully |
| `class_schedules` | ✓ | ✓ | ✓ | — | Admin: schedules list/form; Instructor: R own schedules | Preserve history; only remove unused schedule rows |
| `attendance_sessions` | ✓ | ✓ | ✓ | — | Instructor: session list/detail/form; Admin: R | Dated meeting records should be retained; correct instead of deleting |
| `attendance_records` | ✓ | ✓ | ✓ | — | Instructor: session attendance list/form; Admin: reports | Audit/history; corrections are edits, not routine deletes |

## Field-to-control list: `attendance_records` (main form)
| Column | Control | Required? |
|---|---|---|
| `session_id` | Class dropdown + Date field on the Class page (together they identify the session) | Yes |
| `section_id` | Not chosen separately: the final prototype derives it from the class (e.g. DB101 • 3A) picked on the Class page | Yes in current schema (filled automatically) |
| `student_id` | Not selected: the roster lists the section's students as “Surname, First name”, sorted A–Z by surname | Yes |
| `attendance_status` | One button per student: Present, Late, Absent, Excused (Save stays off until every student is marked); Edit popup uses a Status select | Yes |
| `remarks` | Text input | No |
| `recorded_at` | Omit; database default timestamp | No |
| `attendance_id` | Omit on Add; auto-increment | No |

## Field-to-control list: `students`
| Column | Control | Required? |
|---|---|---|
| `student_number` | Text input | Yes |
| `first_name` | Text input | Yes |
| `last_name` | Text input | Yes |
| `section_id` | Select section code | Yes |
| `student_id` | Omit on Add; auto-increment | No |

## Field-to-control list: sign-in
| Field | Control | Required? |
|---|---|---|
| Instructor | Select (name and subject code) | Yes |
| Password | Password input with show/hide, 8 or more characters | Yes |
| Repeat password | Password input, first sign-in only | Yes |

## Where the prototype covers CRUD (`prototype/index.html`)
| Page | Operation | What it does |
|---|---|---|
| Sign in | C, R | Creates the instructor password the first time, then checks it. |
| Today | R | The current day's classes and whether attendance is recorded; change own password. |
| Class | C, U | Mark every student, then save (saving again replaces that day's entry). |
| Records | R, U | Filter, then edit status and remarks in a popup. |
| Reports | R | Attendance rate per student; under 75% is flagged. |
| My Week, Schedules | R | Weekly schedule; full timetable. |
| Admin: Students | C, R, U, D | Add, edit, delete. |
| Admin: Instructors | R, U, D | Edit name; reset (delete) the password. |
| Admin: Subjects, Schedules | R, U | Edit name and units; edit day, time and room. |

Adding sections, instructors, subjects, rooms and class offerings is **not** in the prototype yet.

## Schema changes
- `attendance_status` allows `'Present'`, `'Late'`, `'Absent'`, `'Excused'`.
- Added `instructors.password_hash`, `subjects.units` and the `administrators` table.
- Collation is `utf8mb4_unicode_ci`, so the script also runs on MariaDB (XAMPP).
