import { ref, get, set, update } from 'firebase/database';
import { database } from './firebaseConfig';
import { calculateLevel } from '../utils/xpCalculator';

/**
 * Get user data from database
 */
export const getUserData = async (userId) => {
  try {
    const userRef = ref(database, `algomaster/users/${userId}`);
    const snapshot = await get(userRef);

    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error getting user data:', error);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (userId, updates) => {
  try {
    const profileRef = ref(database, `algomaster/users/${userId}/profile`);
    await update(profileRef, updates);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

/**
 * Add XP to user and update level
 */
export const addXP = async (userId, xpToAdd) => {
  try {
    const userData = await getUserData(userId);
    const currentXP = userData.gamification.xp || 0;
    const newXP = currentXP + xpToAdd;
    const newLevel = calculateLevel(newXP);

    const updates = {
      [`algomaster/users/${userId}/gamification/xp`]: newXP,
      [`algomaster/users/${userId}/gamification/level`]: newLevel,
      [`algomaster/users/${userId}/timestamps/lastActive`]: Date.now(),
    };

    await update(ref(database), updates);

    return { newXP, newLevel, xpAdded: xpToAdd };
  } catch (error) {
    console.error('Error adding XP:', error);
    throw error;
  }
};

/**
 * Award badge to user
 */
export const awardBadge = async (userId, badgeId) => {
  try {
    const userData = await getUserData(userId);
    const currentBadges = userData.gamification.badges || [];

    // Check if badge already awarded
    if (currentBadges.includes(badgeId)) {
      return false;
    }

    const newBadges = [...currentBadges, badgeId];
    const badgesRef = ref(database, `algomaster/users/${userId}/gamification/badges`);
    await set(badgesRef, newBadges);

    return true;
  } catch (error) {
    console.error('Error awarding badge:', error);
    throw error;
  }
};

/**
 * Update user progress for an algorithm
 */
export const updateAlgorithmProgress = async (userId, algorithmId, progressData) => {
  try {
    const progressRef = ref(
      database,
      `algomaster/users/${userId}/progress/${algorithmId}`
    );

    const currentProgress = await get(progressRef);
    const current = currentProgress.exists() ? currentProgress.val() : {};

    const updated = {
      attempts: (current.attempts || 0) + 1,
      correct: progressData.correct ? (current.correct || 0) + 1 : current.correct || 0,
      accuracy: 0,
      avgTime: 0,
      hintUsage: (current.hintUsage || 0) + (progressData.hintsUsed || 0),
      difficulty: progressData.difficulty || current.difficulty || 1,
      completed: progressData.completed || current.completed || false,
      lastAttempt: Date.now(),
    };

    // Calculate accuracy
    updated.accuracy = Math.floor((updated.correct / updated.attempts) * 100);

    // Calculate average time
    const totalTime = (current.avgTime || 0) * (current.attempts || 0) + progressData.time;
    updated.avgTime = Math.floor(totalTime / updated.attempts);

    await set(progressRef, updated);

    return updated;
  } catch (error) {
    console.error('Error updating algorithm progress:', error);
    throw error;
  }
};

/**
 * Update streak
 */
export const updateStreak = async (userId) => {
  try {
    const userData = await getUserData(userId);
    const lastChallenge = userData.timestamps?.lastChallenge;
    const now = Date.now();
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

    let newStreak = userData.gamification.streaks || 0;

    if (!lastChallenge) {
      // First challenge
      newStreak = 1;
    } else {
      const timeSinceLastChallenge = now - lastChallenge;

      if (timeSinceLastChallenge < TWENTY_FOUR_HOURS) {
        // Continue streak
        newStreak += 1;
      } else if (timeSinceLastChallenge < TWENTY_FOUR_HOURS * 2) {
        // Within grace period, maintain streak
        // Don't change streak
      } else {
        // Streak broken
        newStreak = 1;
      }
    }

    const updates = {
      [`algomaster/users/${userId}/gamification/streaks`]: newStreak,
      [`algomaster/users/${userId}/timestamps/lastChallenge`]: now,
    };

    await update(ref(database), updates);

    return newStreak;
  } catch (error) {
    console.error('Error updating streak:', error);
    throw error;
  }
};

/**
 * Get user's algorithm progress
 */
export const getUserProgress = async (userId) => {
  try {
    const progressRef = ref(database, `algomaster/users/${userId}/progress`);
    const snapshot = await get(progressRef);

    if (snapshot.exists()) {
      return snapshot.val();
    }
    return {};
  } catch (error) {
    console.error('Error getting user progress:', error);
    throw error;
  }
};
