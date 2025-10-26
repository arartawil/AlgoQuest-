import { XP_REWARDS, XP_THRESHOLDS } from './constants';

/**
 * Calculate XP earned based on performance
 * @param {boolean} isCorrect - Whether the answer was correct
 * @param {number} responseTime - Time taken in seconds
 * @param {number} hintsUsed - Number of hints used
 * @param {number} timeLimit - Time limit for the challenge
 * @param {boolean} hasStreak - Whether user has an active streak
 * @returns {number} - XP earned
 */
export const calculateXP = (
  isCorrect,
  responseTime,
  hintsUsed,
  timeLimit,
  hasStreak = false
) => {
  if (!isCorrect) return 0;

  let xp = XP_REWARDS.BASE;

  // Speed bonus (faster = more bonus)
  const speedRatio = responseTime / timeLimit;
  if (speedRatio < 0.3) {
    xp += XP_REWARDS.SPEED_BONUS_MAX;
  } else if (speedRatio < 0.5) {
    xp += Math.floor(XP_REWARDS.SPEED_BONUS_MAX * 0.7);
  } else if (speedRatio < 0.7) {
    xp += Math.floor(XP_REWARDS.SPEED_BONUS_MAX * 0.3);
  }

  // Hint penalty
  xp -= hintsUsed * XP_REWARDS.HINT_PENALTY;

  // Streak bonus
  if (hasStreak) {
    xp += XP_REWARDS.STREAK_BONUS;
  }

  // Perfect score bonus (no hints, fast time)
  if (hintsUsed === 0 && speedRatio < 0.3) {
    xp += XP_REWARDS.PERFECT_SCORE;
  }

  return Math.max(0, xp);
};

/**
 * Calculate level from total XP
 * @param {number} totalXP - Total XP accumulated
 * @returns {number} - Current level (1-100)
 */
export const calculateLevel = (totalXP) => {
  for (let level = 0; level < XP_THRESHOLDS.length; level++) {
    if (totalXP < XP_THRESHOLDS[level]) {
      return level + 1;
    }
  }
  return 100; // Max level
};

/**
 * Get XP progress for current level
 * @param {number} totalXP - Total XP accumulated
 * @returns {object} - { currentLevel, currentLevelXP, nextLevelXP, progress }
 */
export const getXPProgress = (totalXP) => {
  const currentLevel = calculateLevel(totalXP);

  if (currentLevel === 100) {
    return {
      currentLevel: 100,
      currentLevelXP: totalXP,
      nextLevelXP: totalXP,
      progress: 100,
    };
  }

  const currentLevelThreshold = currentLevel > 1 ? XP_THRESHOLDS[currentLevel - 2] : 0;
  const nextLevelThreshold = XP_THRESHOLDS[currentLevel - 1];
  const xpInCurrentLevel = totalXP - currentLevelThreshold;
  const xpNeededForLevel = nextLevelThreshold - currentLevelThreshold;
  const progress = Math.floor((xpInCurrentLevel / xpNeededForLevel) * 100);

  return {
    currentLevel,
    currentLevelXP: xpInCurrentLevel,
    nextLevelXP: xpNeededForLevel,
    progress,
  };
};
