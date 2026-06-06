import ApiError from "../utils/api-error.js";
import asyncHandler from "../utils/async-handler.js";
import * as imageService from "../services/image.service.js";
import * as uploadService from "../services/upload.service.js";
import ApiResponse from "../utils/api-response.js";
import checkLocationRange from "../services/location.service.js";

/**
 * Upload Image Controller
 *
 * Workflow:
 * 1. Validate user coordinates against configured static location
 * 2. Reject request if user is outside 50 KM radius
 * 3. Compress uploaded image using Sharp
 * 4. Store compressed image directly in MySQL
 * 5. Return upload ID
 */
export const uploadImage = asyncHandler(async (req, res) => {
  const { latitude, longitude } = req.body;

  if (!req.file) {
    throw new ApiError(400, "Image is required");
  }

  const locationCheck = checkLocationRange(Number(latitude), Number(longitude));

  if (!locationCheck.withinRange) {
    throw new ApiError(400, "Not in range");
  }

  const compressedImageBuffer = await imageService.compressImage(
    req.file.buffer,
  );

  if (!compressedImageBuffer) {
    throw new ApiError(500, "Failed to compress image");
  }

  const uploadId = await uploadService.saveUpload(
    latitude,
    longitude,
    compressedImageBuffer,
  );

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { uploadId, distance: locationCheck.distance },
        "Image uploaded successfully",
      ),
    );
});
