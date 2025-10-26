import { ref, get, set } from 'firebase/database';
import { database } from './firebaseConfig';
import { awardBadge } from './userService';

/**
 * Badge definitions
 */
export const BADGES = {
  // Achievement Badges
  FIRST_STEPS: {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Complete your first algorithm challenge',
    icon: '🎯',
    rarity: 'common',
    criteria: { type: 'challenges_completed', value: 1 },
  },
  ALGORITHM_NOVICE: {
    id: 'algorithm_novice',
    name: 'Algorithm Novice',
    description: 'Complete 10 algorithm challenges',
    icon: '📚',
    rarity: 'common',
    criteria: { type: 'challenges_completed', value: 10 },
  },
  ALGORITHM_EXPERT: {
    id: 'algorithm_expert',
    name: 'Algorithm Expert',
    description: 'Complete 50 algorithm challenges',
    icon: '🎓',
    rarity: 'rare',
    criteria: { type: 'challenges_completed', value: 50 },
  },
  ALGORITHM_MASTER: {
    id: 'algorithm_master',
    name: 'Algorithm Master',
    description: 'Complete 100 algorithm challenges',
    icon: '👑',
    rarity: 'legendary',
    criteria: { type: 'challenges_completed', value: 100 },
  },

  // Behavioral Badges
  SPEED_DEMON: {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete 10 challenges in under 30 seconds each',
    icon: '⚡',
    rarity: 'uncommon',
    criteria: { type: 'fast_completions', value: 10 },
  },
  PERFECTIONIST: {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Get 100% accuracy on 20 challenges',
    icon: '💯',
    rarity: 'rare',
    criteria: { type: 'perfect_scores', value: 20 },
  },
  NO_HINTS_NEEDED: {
    id: 'no_hints_needed',
    name: 'No Hints Needed',
    description: 'Complete 25 challenges without using any hints',
    icon: '🧠',
    rarity: 'uncommon',
    criteria: { type: 'no_hints', value: 25 },
  },
  STREAK_MASTER: {
    id: 'streak_master',
    name: 'Streak Master',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    rarity: 'rare',
    criteria: { type: 'streak_days', value: 7 },
  },
  STREAK_LEGEND: {
    id: 'streak_legend',
    name: 'Streak Legend',
    description: 'Maintain a 30-day learning streak',
    icon: '🌟',
    rarity: 'legendary',
    criteria: { type: 'streak_days', value: 30 },
  },

  // Category Badges
  SORTING_SPECIALIST: {
    id: 'sorting_specialist',
    name: 'Sorting Specialist',
    description: 'Master all sorting algorithms',
    icon: '📊',
    rarity: 'uncommon',
    criteria: { type: 'category_master', value: 'sorting' },
  },
  SEARCH_EXPERT: {
    id: 'search_expert',
    name: 'Search Expert',
    description: 'Master all searching algorithms',
    icon: '🔍',
    rarity: 'uncommon',
    criteria: { type: 'category_master', value: 'searching' },
  },
  GRAPH_GURU: {
    id: 'graph_guru',
    name: 'Graph Guru',
    description: 'Master all graph algorithms',
    icon: '🕸️',
    rarity: 'rare',
    criteria: { type: 'category_master', value: 'graph' },
  },

  // Level Badges
  LEVEL_10: {
    id: 'level_10',
    name: 'Rising Star',
    description: 'Reach Level 10',
    icon: '⭐',
    rarity: 'common',
    criteria: { type: 'level_reached', value: 10 },
  },
  LEVEL_25: {
    id: 'level_25',
    name: 'Skilled Learner',
    description: 'Reach Level 25',
    icon: '🌠',
    rarity: 'uncommon',
    criteria: { type: 'level_reached', value: 25 },
  },
  LEVEL_50: {
    id: 'level_50',
    name: 'Elite Coder',
    description: 'Reach Level 50',
    icon: '💎',
    rarity: 'rare',
    criteria: { type: 'level_reached', value: 50 },
  },
  LEVEL_100: {
    id: 'level_100',
    name: 'Legendary Programmer',
    description: 'Reach Level 100',
    icon: '🏆',
    rarity: 'legendary',
    criteria: { type: 'level_reached', value: 100 },
  },
};

/**
 * Check and award badges based on user achievements
 */
export const checkAndAwardBadges = async (userId, userData) => {
  const awardedBadges = [];

  try {
    // Get user stats
    const stats = await getUserStats(userId, userData);

    // Check each badge
    for (const badge of Object.values(BADGES)) {
      // Skip if already awarded
      if (userData.gamification.badges?.includes(badge.id)) {
        continue;
      }

      let shouldAward = false;

      switch (badge.criteria.type) {
        case 'challenges_completed':
          shouldAward = stats.totalChallenges >= badge.criteria.value;
          break;
        case 'fast_completions':
          shouldAward = stats.fastCompletions >= badge.criteria.value;
          break;
        case 'perfect_scores':
          shouldAward = stats.perfectScores >= badge.criteria.value;
          break;
        case 'no_hints':
          shouldAward = stats.noHintsCompletions >= badge.criteria.value;
          break;
        case 'streak_days':
          shouldAward = userData.gamification.streaks >= badge.criteria.value;
          break;
        case 'level_reached':
          shouldAward = userData.gamification.level >= badge.criteria.value;
          break;
        case 'category_master':
          shouldAward = stats.categoryMastery[badge.criteria.value] || false;
          break;
      }

      if (shouldAward) {
        await awardBadge(userId, badge.id);
        awardedBadges.push(badge);
      }
    }

    return awardedBadges;
  } catch (error) {
    console.error('Error checking badges:', error);
    return awardedBadges;
  }
};

/**
 * Get user statistics for badge checking
 */
const getUserStats = async (userId, userData) => {
  const progress = userData.progress || {};

  const stats = {
    totalChallenges: 0,
    fastCompletions: 0,
    perfectScores: 0,
    noHintsCompletions: 0,
    categoryMastery: {},
  };

  // Aggregate progress data
  Object.entries(progress).forEach(([algorithmId, data]) => {
    stats.totalChallenges += data.attempts || 0;

    // Check for fast completions (avgTime < 30s)
    if (data.avgTime && data.avgTime < 30) {
      stats.fastCompletions += 1;
    }

    // Check for perfect scores (100% accuracy)
    if (data.accuracy === 100) {
      stats.perfectScores += 1;
    }

    // Check for no hints used
    if (data.hintUsage === 0 && data.attempts > 0) {
      stats.noHintsCompletions += 1;
    }
  });

  return stats;
};

/**
 * Get badge details by ID
 */
export const getBadgeDetails = (badgeId) => {
  return Object.values(BADGES).find((badge) => badge.id === badgeId) || null;
};

/**
 * Get all badges for a user with details
 */
export const getUserBadgesWithDetails = (userBadges) => {
  return userBadges
    .map((badgeId) => getBadgeDetails(badgeId))
    .filter((badge) => badge !== null);
};
