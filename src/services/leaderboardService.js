import { ref, get, set, query, orderByChild, limitToLast } from 'firebase/database';
import { database } from './firebaseConfig';
import { LEADERBOARD_LIMIT, LEADERBOARD_TYPES } from '../utils/constants';

/**
 * Update user's leaderboard entry
 */
export const updateLeaderboardEntry = async (userId, userData) => {
  try {
    const { displayName, avatar } = userData.profile;
    const { xp, level } = userData.gamification;

    const leaderboardEntry = {
      userId,
      displayName,
      avatar,
      xp,
      level,
      lastUpdated: Date.now(),
    };

    // Update all-time leaderboard
    const allTimeRef = ref(database, `algomaster/leaderboards/allTime/${userId}`);
    await set(allTimeRef, leaderboardEntry);

    // Update weekly leaderboard
    const weeklyRef = ref(database, `algomaster/leaderboards/weekly/${userId}`);
    await set(weeklyRef, leaderboardEntry);

    // Update monthly leaderboard
    const monthlyRef = ref(database, `algomaster/leaderboards/monthly/${userId}`);
    await set(monthlyRef, leaderboardEntry);
  } catch (error) {
    console.error('Error updating leaderboard:', error);
    throw error;
  }
};

/**
 * Get leaderboard
 */
export const getLeaderboard = async (type = LEADERBOARD_TYPES.ALL_TIME) => {
  try {
    const leaderboardRef = ref(database, `algomaster/leaderboards/${type}`);
    const leaderboardQuery = query(
      leaderboardRef,
      orderByChild('xp'),
      limitToLast(LEADERBOARD_LIMIT)
    );

    const snapshot = await get(leaderboardQuery);

    if (!snapshot.exists()) {
      return [];
    }

    const leaderboardData = [];
    snapshot.forEach((childSnapshot) => {
      leaderboardData.push({
        ...childSnapshot.val(),
        rank: 0, // Will be assigned after sorting
      });
    });

    // Sort by XP descending and assign ranks
    leaderboardData.sort((a, b) => b.xp - a.xp);
    leaderboardData.forEach((entry, index) => {
      entry.rank = index + 1;
    });

    return leaderboardData;
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    throw error;
  }
};

/**
 * Get user's rank on leaderboard
 */
export const getUserRank = async (userId, type = LEADERBOARD_TYPES.ALL_TIME) => {
  try {
    const leaderboard = await getLeaderboard(type);
    const userEntry = leaderboard.find((entry) => entry.userId === userId);

    return userEntry ? userEntry.rank : null;
  } catch (error) {
    console.error('Error getting user rank:', error);
    return null;
  }
};

/**
 * Get top N users
 */
export const getTopUsers = async (limit = 10, type = LEADERBOARD_TYPES.ALL_TIME) => {
  try {
    const leaderboard = await getLeaderboard(type);
    return leaderboard.slice(0, limit);
  } catch (error) {
    console.error('Error getting top users:', error);
    return [];
  }
};

/**
 * Get users around a specific user on leaderboard
 */
export const getUsersAroundUser = async (
  userId,
  range = 5,
  type = LEADERBOARD_TYPES.ALL_TIME
) => {
  try {
    const leaderboard = await getLeaderboard(type);
    const userIndex = leaderboard.findIndex((entry) => entry.userId === userId);

    if (userIndex === -1) {
      return [];
    }

    const startIndex = Math.max(0, userIndex - range);
    const endIndex = Math.min(leaderboard.length, userIndex + range + 1);

    return leaderboard.slice(startIndex, endIndex);
  } catch (error) {
    console.error('Error getting users around user:', error);
    return [];
  }
};
