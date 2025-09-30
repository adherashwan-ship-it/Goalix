// Field dimensions (in meters, scaled for game)
export const FIELD = {
  WIDTH: 100,
  LENGTH: 60,
  CENTER_CIRCLE_RADIUS: 9.14,
  PENALTY_AREA_WIDTH: 40.32,
  PENALTY_AREA_LENGTH: 16.5,
  GOAL_AREA_WIDTH: 18.32,
  GOAL_AREA_LENGTH: 5.5,
  GOAL_WIDTH: 7.32,
  GOAL_HEIGHT: 2.44,
};

// Player settings
export const PLAYER = {
  SPEED: 15,
  SIZE: [1.5, 2, 1] as [number, number, number],
  BALL_CONTROL_DISTANCE: 2,
};

// Ball settings
export const BALL = {
  RADIUS: 0.5,
  BOUNCE_DAMPING: 0.7,
  AIR_RESISTANCE: 0.98,
  GRAVITY: 30,
};

// Game settings
export const GAME = {
  WINNING_SCORE: 5,
  CAMERA_FOLLOW_SPEED: 2,
  CAMERA_LOOK_SPEED: 3,
};

// Team colors
export const COLORS = {
  FIELD_GREEN: "#00A651",
  WHITE: "#FFFFFF",
  RED_TEAM: "#FF0000",
  BLUE_TEAM: "#0066CC",
  GOLD_ACCENT: "#FFD700",
  UI_BACKGROUND: "#1E1E1E",
};

// Audio settings
export const AUDIO = {
  BACKGROUND_VOLUME: 0.3,
  EFFECT_VOLUME: 0.5,
};
