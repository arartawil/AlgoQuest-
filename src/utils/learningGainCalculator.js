/**
 * Calculate learning gain using normalized change formula
 * @param {number} preTestScore - Score before learning (0-100)
 * @param {number} postTestScore - Score after learning (0-100)
 * @returns {number} - Learning gain (-1 to 1)
 */
export const calculateLearningGain = (preTestScore, postTestScore) => {
  // Validate inputs
  if (
    preTestScore < 0 ||
    preTestScore > 100 ||
    postTestScore < 0 ||
    postTestScore > 100
  ) {
    throw new Error('Scores must be between 0 and 100');
  }

  // Avoid division by zero
  if (preTestScore === 100) {
    return postTestScore === 100 ? 0 : -1;
  }

  // Normalized learning gain formula
  const gain = (postTestScore - preTestScore) / (100 - preTestScore);
  return Math.max(-1, Math.min(1, gain));
};

/**
 * Interpret learning gain value
 * @param {number} gain - Learning gain value
 * @returns {string} - Interpretation
 */
export const interpretLearningGain = (gain) => {
  if (gain >= 0.7) return 'Excellent Progress';
  if (gain >= 0.5) return 'Good Progress';
  if (gain >= 0.3) return 'Moderate Progress';
  if (gain >= 0.1) return 'Some Progress';
  if (gain > 0) return 'Minimal Progress';
  if (gain === 0) return 'No Change';
  return 'Regression';
};

/**
 * Calculate overall performance metrics
 * @param {Array} attempts - Array of attempt objects with { correct, time, hintsUsed }
 * @returns {object} - Performance metrics
 */
export const calculatePerformanceMetrics = (attempts) => {
  if (!attempts || attempts.length === 0) {
    return {
      accuracy: 0,
      averageTime: 0,
      averageHints: 0,
      totalAttempts: 0,
      successRate: 0,
    };
  }

  const totalAttempts = attempts.length;
  const correctAttempts = attempts.filter((a) => a.correct).length;
  const totalTime = attempts.reduce((sum, a) => sum + a.time, 0);
  const totalHints = attempts.reduce((sum, a) => sum + (a.hintsUsed || 0), 0);

  return {
    accuracy: Math.floor((correctAttempts / totalAttempts) * 100),
    averageTime: Math.floor(totalTime / totalAttempts),
    averageHints: (totalHints / totalAttempts).toFixed(1),
    totalAttempts,
    successRate: Math.floor((correctAttempts / totalAttempts) * 100),
  };
};
