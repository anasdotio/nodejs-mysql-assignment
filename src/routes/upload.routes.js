import { Router } from "express";
import multer from "multer";
import * as uploadController from "../controllers/upload.controller.js";
import { uploadImageValidation } from "../validators/upload.validator.js";
import { validate } from "../middlewares/validation.middleware.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

/**
 * @route POST /api/v1/uploads
 * @description Accepts user's latitude, longitude, and image.
 * Validates whether the user is within 50 KM of the configured static location.
 * If within range, compresses the image and stores it directly in MySQL.
 *
 * @access Public
 */
router.post(
  "/",
  upload.single("image"),
  uploadImageValidation(),
  validate,
  uploadController.uploadImage,
);

export default router;
