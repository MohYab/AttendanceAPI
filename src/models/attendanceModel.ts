import { pool } from '../config/database.js';
import { Attendance, AttendanceWithDetails } from '../types/index.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';


// Hämta all närvaro
export const getAllAttendance = async (): Promise<Attendance[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM attendance ORDER BY markedAt DESC'
  );
  return rows as Attendance[];
};

// Hämta närvaro med ID
export const getAttendanceById = async (id: number): Promise<Attendance | null> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM attendance WHERE id = ?',
    [id]
  );
  
  if (rows.length === 0) return null;
  return rows[0] as Attendance;
};

// Skapa ny närvaroregistrering
export const createAttendance = async (
  attendance: Omit<Attendance, 'id' | 'markedAt'>
): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES (?, ?, ?, ?, ?)',
    [attendance.studentId, attendance.lessonId, attendance.status, attendance.notes, attendance.markedBy]
  );
  return result.insertId;
};

// Uppdatera närvaro
export const updateAttendance = async (
  id: number,
  attendance: Partial<Omit<Attendance, 'id' | 'markedAt'>>
): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE attendance SET status = COALESCE(?, status), notes = COALESCE(?, notes), markedBy = COALESCE(?, markedBy) WHERE id = ?',
    [attendance.status, attendance.notes, attendance.markedBy, id]
  );
  return result.affectedRows > 0;
};

// Ta bort närvaro
export const deleteAttendance = async (id: number): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM attendance WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};


// Hämta närvaro med student - och lektionsdetaljer
export const getAttendanceWithDetails = async (): Promise<AttendanceWithDetails[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      a.id,
      a.studentId,
      a.lessonId,
      a.status,
      a.notes,
      a.markedAt,
      a.markedBy,
      s.firstName as studentFirstName,
      s.lastName as studentLastName,
      l.subject,
      l.lessonDate
    FROM attendance a
    INNER JOIN students s ON a.studentId = s.id
    INNER JOIN lessons l ON a.lessonId = l.id
    ORDER BY a.markedAt DESC
  `);
  return rows as AttendanceWithDetails[];
};

// Hämta närvaro för en specifik student (med lektionsinfo)
export const getAttendanceByStudent = async (studentId: number): Promise<AttendanceWithDetails[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      a.id,
      a.studentId,
      a.lessonId,
      a.status,
      a.notes,
      a.markedAt,
      a.markedBy,
      l.subject,
      l.lessonDate,
      l.startTime,
      l.endTime,
      l.teacherName
    FROM attendance a
    INNER JOIN lessons l ON a.lessonId = l.id
    WHERE a.studentId = ?
    ORDER BY l.lessonDate DESC, l.startTime DESC
  `, [studentId]);
  return rows as AttendanceWithDetails[];
};

// Hämta närvaro för en specifik lektion (med studentinfo)
export const getAttendanceByLesson = async (lessonId: number): Promise<AttendanceWithDetails[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      a.id,
      a.studentId,
      a.lessonId,
      a.status,
      a.notes,
      a.markedAt,
      a.markedBy,
      s.firstName as studentFirstName,
      s.lastName as studentLastName,
      s.className
    FROM attendance a
    INNER JOIN students s ON a.studentId = s.id
    WHERE a.lessonId = ?
    ORDER BY s.lastName, s.firstName
  `, [lessonId]);
  return rows as AttendanceWithDetails[];
};



// Hämta närvarostatistik för en student
export const getStudentAttendanceStats = async (studentId: number) => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      COUNT(*) as totalLessons,
      SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as presentCount,
      SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absentCount,
      SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as lateCount,
      SUM(CASE WHEN status = 'excused' THEN 1 ELSE 0 END) as excusedCount,
      ROUND(SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as attendanceRate
    FROM attendance
    WHERE studentId = ?
  `, [studentId]);
  
  return rows[0];
};

// Hämta närvarostatistik för en lektion
export const getLessonAttendanceStats = async (lessonId: number) => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      COUNT(*) as totalStudents,
      SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as presentCount,
      SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absentCount,
      SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as lateCount,
      SUM(CASE WHEN status = 'excused' THEN 1 ELSE 0 END) as excusedCount,
      ROUND(SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as attendanceRate
    FROM attendance
    WHERE lessonId = ?
  `, [lessonId]);
  
  return rows[0];
};

// Hämta närvarostatistik för en klass
export const getClassAttendanceStats = async (className: string) => {
  const [rows] = await pool.query<RowDataPacket[]>(`
    SELECT 
      COUNT(*) as totalRecords,
      SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as presentCount,
      SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) as absentCount,
      SUM(CASE WHEN a.status = 'late' THEN 1 ELSE 0 END) as lateCount,
      SUM(CASE WHEN a.status = 'excused' THEN 1 ELSE 0 END) as excusedCount,
      ROUND(SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as attendanceRate
    FROM attendance a
    INNER JOIN students s ON a.studentId = s.id
    WHERE s.className = ?
  `, [className]);
  
  return rows[0];
};