import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Ladda miljövariabler från .env
dotenv.config();

// Skapa connection pool (bättre än enskilda connections)
export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'attendance_db',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Testa databaskopplingen
export const testConnection = async (): Promise<boolean> => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Databaskoppling lyckades!');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Databasfel:', error);
    return false;
  }
};