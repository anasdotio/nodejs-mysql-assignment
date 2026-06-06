import { pool } from "../config/db.js";
async function createUploadsTable() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS uploads (
      id INT AUTO_INCREMENT PRIMARY KEY,
      latitude DOUBLE NOT NULL,
      longitude DOUBLE NOT NULL,
      image LONGBLOB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await pool.query(createTableQuery);
  console.log("Uploads table created successfully!");
}

export default createUploadsTable;
