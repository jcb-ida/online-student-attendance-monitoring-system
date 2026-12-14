import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool } from './db.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ? [process.env.CLIENT_URL] : true }));
app.use(express.json({ limit: '100kb' }));

const STATUSES = ['Present', 'Late', 'Absent', 'Excused'];
const asyncRoute = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const validId = value => /^\d+$/.test(String(value)) && Number(value) > 0;
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
const idGuard = (req,res,next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID must be a positive whole number.' });
  next();
};
const validate = body => {
  const errors = {};
  const sessionId = Number(body.session_id);
  const studentId = Number(body.student_id);
  if (!validId(sessionId)) errors.session_id = 'Choose a valid class meeting.';
  if (!validId(studentId)) errors.student_id = 'Choose a valid student.';
  if (!STATUSES.includes(body.attendance_status)) errors.attendance_status = 'Choose a valid attendance status.';
  if (body.remarks != null && String(body.remarks).length > 255) errors.remarks = 'Remarks must be 255 characters or fewer.';
  return { errors, sessionId, studentId, remarks: body.remarks ? String(body.remarks).trim() : null, status: body.attendance_status };
};
const selectSql = `
 SELECT ar.attendance_id, ar.session_id, ar.section_id, ar.student_id,
        ar.attendance_status, ar.remarks, ar.recorded_at,
        s.student_number, s.first_name, s.last_name, sec.section_code,
        ats.attendance_date, sub.subject_code, sub.subject_name,
        i.first_name || ' ' || i.last_name AS instructor_name
 FROM attendance_records ar
 JOIN students s ON s.student_id=ar.student_id
 JOIN sections sec ON sec.section_id=ar.section_id
 JOIN attendance_sessions ats ON ats.session_id=ar.session_id
 JOIN class_offerings co ON co.offering_id=ats.offering_id
 JOIN subjects sub ON sub.subject_id=co.subject_id
 JOIN instructors i ON i.instructor_id=co.instructor_id`;

app.get('/api/health', (req,res) => res.json({ status:'ok' }));
app.get('/api/attendance-records', asyncRoute(async (req,res) => {
  const values=[];
  // Search and filters are parameterized; user input is never interpolated into SQL.
  let sql=selectSql; const clauses=[];
  if (req.query.q) { const q=`%${String(req.query.q).slice(0,80)}%`; values.push(q,q,q,q); const n=values.length-3; clauses.push(`(s.student_number ILIKE $${n} OR s.first_name ILIKE $${n+1} OR s.last_name ILIKE $${n+2} OR sub.subject_code ILIKE $${n+3})`); }
  if (req.query.status && STATUSES.includes(req.query.status)) { values.push(req.query.status); clauses.push(`ar.attendance_status=$${values.length}`); }
  if (req.query.section_id && validId(req.query.section_id)) { values.push(Number(req.query.section_id)); clauses.push(`ar.section_id=$${values.length}`); }
  if (req.query.date) { if (!validDate(req.query.date)) return res.status(400).json({error:'Date must be a valid YYYY-MM-DD date.'}); values.push(req.query.date); clauses.push(`ats.attendance_date=$${values.length}`); }
  if (clauses.length) sql += ' WHERE '+clauses.join(' AND ');
  sql += ' ORDER BY ats.attendance_date DESC, ar.attendance_id DESC LIMIT 500';
  const { rows }=await pool.query(sql,values); res.json(rows);
}));
app.get('/api/attendance-records/:id', idGuard, asyncRoute(async (req,res)=>{
  const {rows}=await pool.query(selectSql+' WHERE ar.attendance_id=$1',[Number(req.params.id)]);
  if (!rows.length) return res.status(404).json({error:'Attendance record not found.'});
  res.json(rows[0]);
}));
app.post('/api/attendance-records', asyncRoute(async(req,res)=>{
  const v=validate(req.body); if(Object.keys(v.errors).length) return res.status(400).json({error:'Please correct the highlighted fields.',fields:v.errors});
  const check=await pool.query(`SELECT ats.section_id FROM attendance_sessions ats JOIN students s ON s.student_id=$2 AND s.section_id=ats.section_id WHERE ats.session_id=$1`,[v.sessionId,v.studentId]);
  if(!check.rowCount) return res.status(400).json({error:'The selected student does not belong to this class meeting.'});
  const {rows}=await pool.query(`INSERT INTO attendance_records(session_id,section_id,student_id,attendance_status,remarks) VALUES($1,$2,$3,$4,$5) RETURNING attendance_id`,[v.sessionId,check.rows[0].section_id,v.studentId,v.status,v.remarks]);
  const result=await pool.query(selectSql+' WHERE ar.attendance_id=$1',[rows[0].attendance_id]);
  res.status(201).json(result.rows[0]);
}));
app.put('/api/attendance-records/:id', idGuard, asyncRoute(async(req,res)=>{
  const v=validate(req.body); if(Object.keys(v.errors).length) return res.status(400).json({error:'Please correct the highlighted fields.',fields:v.errors});
  const check=await pool.query(`SELECT ats.section_id FROM attendance_sessions ats JOIN students s ON s.student_id=$2 AND s.section_id=ats.section_id WHERE ats.session_id=$1`,[v.sessionId,v.studentId]);
  if(!check.rowCount) return res.status(400).json({error:'The selected student does not belong to this class meeting.'});
  const update=await pool.query(`UPDATE attendance_records SET session_id=$1,section_id=$2,student_id=$3,attendance_status=$4,remarks=$5 WHERE attendance_id=$6 RETURNING attendance_id`,[v.sessionId,check.rows[0].section_id,v.studentId,v.status,v.remarks,Number(req.params.id)]);
  if(!update.rowCount) return res.status(404).json({error:'Attendance record not found.'});
  const result=await pool.query(selectSql+' WHERE ar.attendance_id=$1',[Number(req.params.id)]);
  res.json(result.rows[0]);
}));
app.delete('/api/attendance-records/:id', idGuard, asyncRoute(async(req,res)=>{
  const result=await pool.query('DELETE FROM attendance_records WHERE attendance_id=$1',[Number(req.params.id)]);
  if(!result.rowCount) return res.status(404).json({error:'Attendance record not found.'});
  res.status(204).end();
}));
app.get('/api/lookups/sessions', asyncRoute(async(req,res)=>{
 const {rows}=await pool.query(`SELECT ats.session_id, ats.section_id, ats.attendance_date, sec.section_code, sub.subject_code, sub.subject_name FROM attendance_sessions ats JOIN sections sec ON sec.section_id=ats.section_id JOIN class_offerings co ON co.offering_id=ats.offering_id JOIN subjects sub ON sub.subject_id=co.subject_id ORDER BY ats.attendance_date DESC, ats.session_id LIMIT 500`);
 res.json(rows);
}));
app.get('/api/lookups/students', asyncRoute(async(req,res)=>{
 const values=[]; let filter='';
 if(req.query.section_id && validId(req.query.section_id)){values.push(Number(req.query.section_id));filter='WHERE s.section_id=$1';}
 const {rows}=await pool.query(`SELECT s.student_id,s.student_number,s.first_name,s.last_name,sec.section_code,s.section_id FROM students s JOIN sections sec ON sec.section_id=s.section_id ${filter} ORDER BY s.last_name,s.first_name LIMIT 1000`,values);
 res.json(rows);
}));
app.get('/api/lookups/sections', asyncRoute(async(req,res)=>{
 const {rows}=await pool.query('SELECT section_id,section_code,year_level FROM sections ORDER BY section_id');res.json(rows);
}));
app.use((req,res)=>res.status(404).json({error:'Endpoint not found.'}));
app.use((err,req,res,next)=>{ console.error(err); if(err.code==='23505') return res.status(400).json({error:'A record already exists for this student and class meeting.'}); if(err.code==='23503') return res.status(400).json({error:'The selected related record is not valid.'}); res.status(500).json({error:'Something went wrong. Please try again.'}); });
if(process.env.NODE_ENV!=='production') app.listen(process.env.PORT||3000,()=>console.log('API listening on port '+(process.env.PORT||3000)));
export default app;
