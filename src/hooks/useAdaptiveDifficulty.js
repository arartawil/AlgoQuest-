import { useState } from 'react';
import { getRecommendedDifficulty, updateQLearning } from '../services/qLearningEngine';

export const useAdaptiveDifficulty = (userId, algorithmId) => {
  const [difficulty, setDifficulty] = useState(1);
  const [loading, setLoading] = useState(false);

  const adjustDifficulty = async (performanceData) => {
    try {
      setLoading(true);

      // Update Q-learning model
      await updateQLearning(userId, algorithmId, performanceData);

      // Get recommended difficulty
      const { recommendedDifficulty, action, reason } = await getRecommendedDifficulty(
        userId,
        algorithmId,
        difficulty,
        performanceData
      );

      setDifficulty(recommendedDifficulty);

      return { recommendedDifficulty, action, reason };
    } catch (error) {
      console.error('Error adjusting difficulty:', error);
      return { recommendedDifficulty: difficulty, action: 'maintain', reason: 'Error occurred' };
    } finally {
      setLoading(false);
    }
  };

  return { difficulty, setDifficulty, adjustDifficulty, loading };
};
