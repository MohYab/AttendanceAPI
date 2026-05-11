
// Student interface
export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  className: string;
  createdAt: Date;
  updatedAt: Date;
}

// Lesson interface
export interface Lesson {
  id: number;
  subject: string;
  lessonDate: Date;
  startTime: string;
  endTime: string;
  teacherName: string;
  createdAt: Date;
}

// Attendance interface
export interface Attendance {
  id: number;
  studentId: number;
  lessonId: number;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes: string | null;
  markedAt: Date;
  markedBy: string | null;
}

// Attendance med joined data (student + lesson info)
export interface AttendanceWithDetails extends Attendance {
  studentFirstName?: string;
  studentLastName?: string;
  subject?: string;
  lessonDate?: Date;
}