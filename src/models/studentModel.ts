import { pool } from '../config/database.js';
import { Student } from '../types/index.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

// Hämta alla studenter
export const getAllStudents = async (): Promise<Student[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM students ORDER BY className, lastName'
  );
  return rows as Student[];
};

// Hämta en specifik student med ID
export const getStudentById = async (id: number): Promise<Student | null> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM students WHERE id = ?',
    [id]
  );
  
  if (rows.length === 0) return null;
  return rows[0] as Student;
};

// Hämta studenter från en specifik klass
export const getStudentsByClass = async (className: string): Promise<Student[]> => {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM students WHERE className = ? ORDER BY lastName',
    [className]
  );
  return rows as Student[];
};

// Skapa en ny student
export const createStudent = async (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> => {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO students (firstName, lastName, email, className) VALUES (?, ?, ?, ?)',
    [student.firstName, student.lastName, student.email, student.className]
  );
  return result.insertId;
};

// Uppdatera en student
export const updateStudent = async (id: number, student: Partial<Omit<Student, 'id' | 'createdAt' | 'updatedAt'>>): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE students SET firstName = COALESCE(?, firstName), lastName = COALESCE(?, lastName), email = COALESCE(?, email), className = COALESCE(?, className) WHERE id = ?',
    [student.firstName, student.lastName, student.email, student.className, id]
  );
  return result.affectedRows > 0;
};

// Ta bort en student
export const deleteStudent = async (id: number): Promise<boolean> => {
  const [result] = await pool.query<ResultSetHeader>(
    'DELETE FROM students WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};