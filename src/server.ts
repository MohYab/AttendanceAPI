/*
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';

// Ladda miljövariabler
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Attendance API is running! 🚀',
    version: '1.0.0'
  });
});

// Health check endpoint
app.get('/health', async (req, res) => {
  const dbOk = await testConnection();
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'healthy' : 'unhealthy',
    database: dbOk ? 'connected' : 'disconnected'
  });
});

// Starta servern
app.listen(PORT, async () => {
  console.log(`🚀 Server körs på http://localhost:${PORT}`);
  
  // Testa databaskoppling vid start
  await testConnection();
});
*/


import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';

// Importera models för testing
import * as studentModel from './models/studentModel.js';
import * as lessonModel from './models/lessonModel.js';
import * as attendanceModel from './models/attendanceModel.js';

// Ladda miljövariabler
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Attendance API is running! 🚀',
    version: '1.0.0',
    endpoints: {
      students: '/api/students',
      lessons: '/api/lessons',
      attendance: '/api/attendance',
      stats: '/api/stats'
    }
  });
});

// Health check endpoint
app.get('/health', async (req, res) => {
  const dbOk = await testConnection();
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'healthy' : 'unhealthy',
    database: dbOk ? 'connected' : 'disconnected'
  });
});


// STUDENT ENDPOINTS (TEST)

// Hämta alla studenter
app.get('/api/students', async (req, res) => {
  try {
    const students = await studentModel.getAllStudents();
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta studenter',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Hämta en student
app.get('/api/students/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const student = await studentModel.getStudentById(id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Student hittades inte'
      });
    }
    
    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta student',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Hämta studenter per klass
app.get('/api/students/class/:className', async (req, res) => {
  try {
    const students = await studentModel.getStudentsByClass(req.params.className);
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta studenter',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// LESSON ENDPOINTS (TEST)

// Hämta alla lektioner
app.get('/api/lessons', async (req, res) => {
  try {
    const lessons = await lessonModel.getAllLessons();
    res.json({
      success: true,
      count: lessons.length,
      data: lessons
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta lektioner',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Hämta en lektion
app.get('/api/lessons/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const lesson = await lessonModel.getLessonById(id);
    
    if (!lesson) {
      return res.status(404).json({
        success: false,
        error: 'Lektion hittades inte'
      });
    }
    
    res.json({
      success: true,
      data: lesson
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta lektion',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});


// ATTENDANCE ENDPOINTS (TEST)

// Hämta all närvaro (med detaljer)
app.get('/api/attendance', async (req, res) => {
  try {
    const attendance = await attendanceModel.getAttendanceWithDetails();
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta närvaro',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Hämta närvaro för en student
app.get('/api/attendance/student/:studentId', async (req, res) => {
  try {
    const studentId = parseInt(req.params.studentId);
    const attendance = await attendanceModel.getAttendanceByStudent(studentId);
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta närvaro för student',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Hämta närvaro för en lektion
app.get('/api/attendance/lesson/:lessonId', async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    const attendance = await attendanceModel.getAttendanceByLesson(lessonId);
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta närvaro för lektion',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});


// STATISTIK ENDPOINTS (VG)
// Statistik för en student
app.get('/api/stats/student/:studentId', async (req, res) => {
  try {
    const studentId = parseInt(req.params.studentId);
    const stats = await attendanceModel.getStudentAttendanceStats(studentId);
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta statistik',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Statistik för en lektion
app.get('/api/stats/lesson/:lessonId', async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);
    const stats = await attendanceModel.getLessonAttendanceStats(lessonId);
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta statistik',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Statistik för en klass
app.get('/api/stats/class/:className', async (req, res) => {
  try {
    const stats = await attendanceModel.getClassAttendanceStats(req.params.className);
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Kunde inte hämta statistik',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, async () => {
  console.log(`Server körs på http://localhost:${PORT}`);
  console.log(`API Dokumentation: http://localhost:${PORT}/`);
  
  await testConnection();
});