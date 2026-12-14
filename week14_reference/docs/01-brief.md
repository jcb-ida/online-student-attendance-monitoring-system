# Project Brief: Online Student Attendance Monitoring System

## 1. The problem
Instructors need a consistent way to record attendance for each class meeting and review students’ attendance history. Paper lists or scattered records make it harder to summarize absences and look up attendance by student, section, subject, instructor, or date.

## 2. Users and what they need to do
| User role | What they need to do |
|---|---|
| Instructor | View assigned class offerings and schedules; record and review attendance for their classes. |
| Administrator | Manage sections, students, instructors, subjects, rooms, class offerings, and schedules; review attendance records. |

## 3. The database behind it
Database: `online_student_attendance` (MySQL). It contains 10 tables.
- `sections`: section code and year level.
- `students`: student identifiers and names linked to a section.
- `instructors`: instructor identifiers, names and password hash.
- `administrators`: admin username and password hash.
- `subjects`: subject codes, names and units.
- `rooms`: room code and building.
- `class_offerings`: section, subject, instructor, school year, and semester assignments.
- `class_schedules`: meeting day, time, and room for each offering.
- `attendance_sessions`: dated meeting instances.
- `attendance_records`: one student's status for one session, with remarks and timestamp.

## 4. Must-have features
- Sign in with a password; an instructor can open only their own classes.
- Show the current day's classes on the dashboard, plus a weekly schedule.
- View attendance records using attendance sessions, students, and class offerings.
- Search/filter attendance by date, section, subject, and student.
- Record a student's attendance status (Present, Late, Absent, or Excused) for a class session.
- Edit an attendance status or remarks when corrections are authorized.
- Review attendance summaries by student, subject, and section.
- Manage master data and class schedules as an administrator.

## 5. Nice-to-have features
- Export attendance summaries to CSV or PDF.
- Dashboard charts for attendance trends.
- Automated notifications for repeated absences.

## 6. Similar apps I looked at
- Google Classroom: borrow the idea of clearly grouped class spaces and a simple class selector.
- Moodle: borrow the course-oriented navigation and straightforward attendance reports.

*These are reference ideas for the design, not a claim of affiliation.*
