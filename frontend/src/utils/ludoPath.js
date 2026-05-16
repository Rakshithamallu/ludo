// Ludo Coordinate Utilities
export const BOARD_SIZE = 15;

/**
 * Maps track indices (0-51) to [row, col] on a 15x15 grid.
 * This follows the standard clockwise Ludo path.
 */
export const TRACK_PATH = [
    [6, 1], [6, 2], [6, 3], [6, 4], [6, 5], // Red start stretch
    [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], // Top left up
    [0, 7], [0, 8], // Top middle
    [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], // Top right down
    [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], // Right stretch
    [7, 14], [8, 14], // Right middle
    [8, 13], [8, 12], [8, 11], [8, 10], [8, 9], [8, 8], // Right bottom left
    [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], // Bottom right down
    [14, 7], [14, 6], // Bottom middle
    [13, 6], [12, 6], [11, 6], [10, 6], [9, 6], [8, 6], // Bottom left up
    [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0], // Left stretch
    [7, 0], [6, 0] // Left middle
];

/**
 * Home stretches for each color (5 cells)
 */
export const HOME_STRETCH = {
    red: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
    green: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]],
    yellow: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]],
    blue: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7], [8, 7]]
};

/**
 * Home base 2x2 grid positions [row, col]
 */
export const BASE_POSITIONS = {
    red: [[1.5, 1.5], [1.5, 3.5], [3.5, 1.5], [3.5, 3.5]],
    green: [[1.5, 10.5], [1.5, 12.5], [3.5, 10.5], [3.5, 12.5]],
    yellow: [[10.5, 10.5], [10.5, 12.5], [12.5, 10.5], [12.5, 12.5]],
    blue: [[10.5, 1.5], [10.5, 3.5], [12.5, 1.5], [12.5, 3.5]]
};

/**
 * Start indices on the TRACK_PATH for each color
 */
export const START_INDICES = {
    red: 0,
    green: 13,
    yellow: 26,
    blue: 39
};
