import { useState, useEffect } from 'react';
import { getLeaderboard, getUserRank } from '../services/leaderboardService';
import { LEADERBOARD_TYPES } from '../utils/constants';

export const useLeaderboard = (type = LEADERBOARD_TYPES.ALL_TIME, userId = null) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        const data = await getLeaderboard(type);
        setLeaderboard(data);

        if (userId) {
          const rank = await getUserRank(userId, type);
          setUserRank(rank);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [type, userId]);

  return { leaderboard, userRank, loading, error };
};
