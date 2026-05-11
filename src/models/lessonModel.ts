import { pool } from '../config/database.js';
import { Lesson } from '../types/index.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

// Hämta alla lektioner
export const getAllLessons = async (): Promise<Lesson[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM lessons ORDER BY lessonDate DESC, startTime DESC'
  );
  return rows as Lesson[];
};

// Hämta en specifik lektion
export const getLessonById = async (id: number): Promise<Lesson | null> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM lessons WHERE id = ?',
    [id]
  );
  
  if (rows.length === 0) return null;
  return rows[0] as Lesson;
};

// Hämta lektioner för ett specifikt ämne
export const getLessonsBySubject = async (subject: string): Promise<Lesson[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM lessons WHERE subject = ? ORDER BY lessonDate DESC',
    [subject]
  );
  return rows as Lesson[];
};

// Hämta lektioner för en specifik lärare
export const getLessonsByTeacher = async (teacherName: string): Promise<Lesson[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM lessons WHERE teacherName = ? ORDER BY lessonDate DESC',
    [teacherName]
  );
  return rows as Lesson[];
};

// Hämta lektioner för ett datum
export const getLessonsByDate = async (date: string): Promise<Lesson[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM lessons WHERE lessonDate = ? ORDER BY startTime',
    [date]
  );
  return rows as Lesson[];
};

// Skapa en ny lektion
export const createLesson = async (lesson: Omit<Lesson, 'id' | 'createdAt'>): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO lessons (subject, lessonDate, startTime, endTime, teacherName) VALUES (?, ?, ?, ?, ?)',
    [lesson.subject, lesson.lessonDate, lesson.startTime, lesson.endTime, lesson.teacherName]
  );
  return result.insertId;
};

// Uppdatera en lektion
export const updateLesson = async (id: number, lesson: Partial<Omit<Lesson, 'id' | 'createdAt'>>): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE lessons SET subject = COALESCE(?, subject), lessonDate = COALESCE(?, lessonDate), startTime = COALESCE(?, startTime), endTime = COALESCE(?, endTime), teacherName = COALESCE(?, teacherName) WHERE id = ?',
    [lesson.subject, lesson.lessonDate, lesson.startTime, lesson.endTime, lesson.teacherName, id]
  );
  return result.affectedRows > 0;
};

// Ta bort en lektion
export const deleteLesson = async (id: number): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM lessons WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};