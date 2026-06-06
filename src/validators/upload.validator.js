import { body } from "express-validator";

export const uploadImageValidation = () => {
  return [
    body("latitude")
      .notEmpty()
      .withMessage("Latitude is required")
      .isFloat({ min: -90, max: 90 })
      .withMessage("Invalid latitude "),
    body("longitude")
      .notEmpty()
      .withMessage("Longitude is required")
      .isFloat({ min: -180, max: 180 })
      .withMessage("Invalid longitude "),
  ];
};
