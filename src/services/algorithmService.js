import { ref, get } from 'firebase/database';
import { database } from './firebaseConfig';

/**
 * Get all algorithms
 */
export const getAllAlgorithms = async () => {
  try {
    const algorithmsRef = ref(database, 'algomaster/algorithms');
    const snapshot = await get(algorithmsRef);

    if (snapshot.exists()) {
      return snapshot.val();
    }
    return {};
  } catch (error) {
    console.error('Error getting algorithms:', error);
    throw error;
  }
};

/**
 * Get algorithm by ID
 */
export const getAlgorithmById = async (algorithmId) => {
  try {
    const algorithmRef = ref(database, `algomaster/algorithms/${algorithmId}`);
    const snapshot = await get(algorithmRef);

    if (snapshot.exists()) {
      return { id: algorithmId, ...snapshot.val() };
    }
    return null;
  } catch (error) {
    console.error('Error getting algorithm:', error);
    throw error;
  }
};

/**
 * Get algorithms by category
 */
export const getAlgorithmsByCategory = async (category) => {
  try {
    const algorithms = await getAllAlgorithms();
    return Object.entries(algorithms)
      .filter(([_, algo]) => algo.category === category)
      .map(([id, algo]) => ({ id, ...algo }));
  } catch (error) {
    console.error('Error getting algorithms by category:', error);
    throw error;
  }
};

/**
 * Get algorithms by difficulty
 */
export const getAlgorithmsByDifficulty = async (difficulty) => {
  try {
    const algorithms = await getAllAlgorithms();
    return Object.entries(algorithms)
      .filter(([_, algo]) => algo.baseDifficulty === difficulty)
      .map(([id, algo]) => ({ id, ...algo }));
  } catch (error) {
    console.error('Error getting algorithms by difficulty:', error);
    throw error;
  }
};

/**
 * Get challenge from algorithm
 */
export const getChallenge = async (algorithmId, challengeIndex = 0) => {
  try {
    const algorithm = await getAlgorithmById(algorithmId);

    if (!algorithm || !algorithm.challenges || algorithm.challenges.length === 0) {
      return null;
    }

    const challenge = algorithm.challenges[challengeIndex];
    return {
      ...challenge,
      algorithmId,
      algorithmName: algorithm.name,
      category: algorithm.category,
    };
  } catch (error) {
    console.error('Error getting challenge:', error);
    throw error;
  }
};

/**
 * Validate answer
 */
export const validateAnswer = (challenge, userAnswer) => {
  if (!challenge || challenge.correct === undefined) {
    return false;
  }

  return challenge.correct === userAnswer;
};
