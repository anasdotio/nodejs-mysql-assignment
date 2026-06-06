import { pool } from "../config/db.js";
import ApiError from "../utils/api-error.js";

/**
 * Saves the uploaded image along with its latitude and longitude to the database.
 * @param {number} latitude - The latitude of the upload location
 * @param {number} longitude - The longitude of the upload location
 * @param {Buffer} imageBuffer - The compressed image buffer
 * @returns {Promise<number>} The ID of the saved upload
 */
export const saveUpload = async (latitude, longitude, imageBuffer) => {
  const [result] = await pool.query(
    "INSERT INTO uploads (latitude, longitude, image) VALUES (?, ?, ?)",
    [latitude, longitude, imageBuffer],
  );

  if (result.affectedRows === 0) {
    throw new ApiError(500, "Failed to save upload to the database");
  }

  return result.insertId;
};
