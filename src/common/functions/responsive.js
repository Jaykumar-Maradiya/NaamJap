import {Dimensions, PixelRatio} from 'react-native';

// Get the dimensions of the current screen dynamically
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

// Reference dimensions based on your design (e.g., iPhone 11, or another target device)
const BASE_WIDTH = 375;  // Reference device width (iPhone 11)
const BASE_HEIGHT = 812; // Reference device height (iPhone 11)

/**
 * Scale the width based on the screen's width, keeping the design consistent.
 * @param {number} size - The width to scale.
 * @returns {number} - The scaled width based on the current screen width.
 */
export const scaleWidth = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;

/**
 * Scale the height based on the screen's height, keeping the design consistent.
 * @param {number} size - The height to scale.
 * @returns {number} - The scaled height based on the current screen height.
 */
export const scaleHeight = (size) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;

/**
 * Scale font size based on the screen's width, making text consistent across devices.
 * @param {number} size - The font size to scale.
 * @returns {number} - The scaled font size.
 */
export const scaleFont = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;

/**
 * Normalize size based on pixel density, ensuring elements like icons are consistent across devices.
 * @param {number} size - The size to normalize.
 * @returns {number} - The normalized size for the current screen.
 */
export const normalizeSize = (size) => {
  const newSize = size * (SCREEN_WIDTH / BASE_WIDTH);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Check if the device is in landscape mode.
 * @returns {boolean} - Returns true if the device is in landscape mode.
 */
export const isLandscape = () => SCREEN_WIDTH > SCREEN_HEIGHT;
