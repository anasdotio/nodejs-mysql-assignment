import mysql from "mysql2/promise";
import createUploadsTable from "../constants/createUploadsTable.js";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_HOST || 3306,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function connectDB() {
  try {
    const connection = await pool.getConnection();
    console.log("Connected to the MySQL database successfully!");

    await createUploadsTable();

    connection.release();
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }
}

export { pool, connectDB };
