// XP and Level Constants
export const XP_THRESHOLDS = Array.from({ length: 100 }, (_, i) => {
  // Exponential XP curve: level 1 = 100 XP, increases by 15% each level
  return Math.floor(100 * Math.pow(1.15, i));
});

export const XP_REWARDS = {
  BASE: 50,
  SPEED_BONUS_MAX: 30,
  HINT_PENALTY: 10,
  STREAK_BONUS: 25,
  PERFECT_SCORE: 100,
};

// Badge Rarity
export const BADGE_RARITY = {
  COMMON: 'common',
  UNCOMMON: 'uncommon',
  RARE: 'rare',
  LEGENDARY: 'legendary',
};

// Algorithm Categories
export const ALGORITHM_CATEGORIES = {
  SORTING: 'sorting',
  SEARCHING: 'searching',
  GRAPH: 'graph',
  DYNAMIC_PROGRAMMING: 'dynamic_programming',
  GREEDY: 'greedy',
  TREE: 'tree',
  STRING: 'string',
  BACKTRACKING: 'backtracking',
};

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: 1,
  EASY: 2,
  MEDIUM: 3,
  HARD: 4,
  EXPERT: 5,
};

// Q-Learning Constants
export const Q_LEARNING = {
  ALPHA: 0.1, // Learning rate
  GAMMA: 0.9, // Discount factor
  STATES: {
    ACCURACY: {
      LOW: 'low', // <60%
      MEDIUM: 'medium', // 60-80%
      HIGH: 'high', // >80%
    },
    RESPONSE_TIME: {
      SLOW: 'slow', // >30s
      MEDIUM: 'medium', // 10-30s
      FAST: 'fast', // <10s
    },
    HINT_USAGE: {
      NONE: 'none', // 0 hints
      FEW: 'few', // 1-2 hints
      MANY: 'many', // 3+ hints
    },
  },
  ACTIONS: {
    DECREASE: 'decrease',
    MAINTAIN: 'maintain',
    INCREASE: 'increase',
  },
};

// Time Limits (in seconds)
export const TIME_LIMITS = {
  BEGINNER: 180, // 3 minutes
  EASY: 150,
  MEDIUM: 120,
  HARD: 90,
  EXPERT: 60,
};

// Leaderboard
export const LEADERBOARD_TYPES = {
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  ALL_TIME: 'allTime',
};

export const LEADERBOARD_LIMIT = 50;

// Streak
export const STREAK_THRESHOLD_HOURS = 24;

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  LEARNING_PATH: '/learning',
  CHALLENGE: '/challenge/:algorithmId',
  LEADERBOARD: '/leaderboard',
  ANALYTICS: '/analytics',
  BADGES: '/badges',
  PROFILE: '/profile',
};
