import calculateDistance from "../utils/distance.js";
import locationConstants from "../constants/location.js";

/**
 * @description Checks whether the user's location falls
 * within the configured 50 KM radius.
 * @param {number} latitude - User's latitude
 * @param {number} longitude - User's longitude
 * @returns {Object} An object containing the distance and whether the user is within range
 */
const checkLocationRange = (latitude, longitude) => {
  const distance = calculateDistance(
    locationConstants.STATIC_LAT,
    locationConstants.STATIC_LON,
    latitude,
    longitude,
  );

  return {
    distance: Number(distance.toFixed(2)),
    withinRange: distance <= locationConstants.MAX_DISTANCE_KM,
  };
};

export default checkLocationRange;
