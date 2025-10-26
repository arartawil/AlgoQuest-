import { ref, get, set } from 'firebase/database';
import { database } from './firebaseConfig';
import { Q_LEARNING } from '../utils/constants';

/**
 * Initialize Q-table for a user and algorithm
 */
const initializeQTable = () => {
  const qTable = {};
  const { STATES, ACTIONS } = Q_LEARNING;

  // Create all possible state combinations
  Object.values(STATES.ACCURACY).forEach((acc) => {
    Object.values(STATES.RESPONSE_TIME).forEach((time) => {
      Object.values(STATES.HINT_USAGE).forEach((hint) => {
        const state = `${acc}_${time}_${hint}`;
        qTable[state] = {};

        // Initialize Q-values for all actions
        Object.values(ACTIONS).forEach((action) => {
          qTable[state][action] = 0.5; // Initial neutral value
        });
      });
    });
  });

  return qTable;
};

/**
 * Get current state based on performance metrics
 */
const getState = (accuracy, responseTime, hintsUsed) => {
  const { STATES } = Q_LEARNING;

  // Determine accuracy state
  let accState;
  if (accuracy < 60) accState = STATES.ACCURACY.LOW;
  else if (accuracy <= 80) accState = STATES.ACCURACY.MEDIUM;
  else accState = STATES.ACCURACY.HIGH;

  // Determine response time state
  let timeState;
  if (responseTime > 30) timeState = STATES.RESPONSE_TIME.SLOW;
  else if (responseTime >= 10) timeState = STATES.RESPONSE_TIME.MEDIUM;
  else timeState = STATES.RESPONSE_TIME.FAST;

  // Determine hint usage state
  let hintState;
  if (hintsUsed === 0) hintState = STATES.HINT_USAGE.NONE;
  else if (hintsUsed <= 2) hintState = STATES.HINT_USAGE.FEW;
  else hintState = STATES.HINT_USAGE.MANY;

  return `${accState}_${timeState}_${hintState}`;
};

/**
 * Calculate reward based on performance
 */
const calculateReward = (isCorrect, responseTime, hintsUsed) => {
  if (!isCorrect) return -0.5;

  let reward = 1.0;

  // Penalty for hint usage
  reward -= hintsUsed * 0.1;

  // Penalty for slow response (time in seconds)
  if (responseTime > 30) {
    reward -= 0.3;
  } else if (responseTime > 60) {
    reward -= 0.5;
  }

  // Normalize time penalty
  const timePenalty = Math.min(responseTime / 300, 0.5);
  reward -= timePenalty;

  return Math.max(-1, Math.min(1, reward));
};

/**
 * Select best action using epsilon-greedy strategy
 */
const selectAction = (qTable, state, epsilon = 0.1) => {
  const { ACTIONS } = Q_LEARNING;

  // Exploration vs Exploitation
  if (Math.random() < epsilon) {
    // Explore: random action
    const actions = Object.values(ACTIONS);
    return actions[Math.floor(Math.random() * actions.length)];
  } else {
    // Exploit: choose action with highest Q-value
    const stateActions = qTable[state];
    let bestAction = ACTIONS.MAINTAIN;
    let maxQ = -Infinity;

    Object.entries(stateActions).forEach(([action, qValue]) => {
      if (qValue > maxQ) {
        maxQ = qValue;
        bestAction = action;
      }
    });

    return bestAction;
  }
};

/**
 * Update Q-value using Bellman equation
 */
const updateQValue = (qTable, state, action, reward, nextState) => {
  const { ALPHA, GAMMA } = Q_LEARNING;

  // Get current Q-value
  const currentQ = qTable[state][action];

  // Get max Q-value for next state
  const nextStateQs = Object.values(qTable[nextState]);
  const maxNextQ = Math.max(...nextStateQs);

  // Bellman equation: Q(s,a) = Q(s,a) + α[r + γ*max(Q(s',a')) - Q(s,a)]
  const newQ = currentQ + ALPHA * (reward + GAMMA * maxNextQ - currentQ);

  qTable[state][action] = newQ;

  return qTable;
};

/**
 * Get or create Q-table for user and algorithm
 */
export const getQTable = async (userId, algorithmId) => {
  try {
    const qTableRef = ref(
      database,
      `algomaster/users/${userId}/qlearning/${algorithmId}`
    );
    const snapshot = await get(qTableRef);

    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      // Initialize new Q-table
      const newQTable = initializeQTable();
      await set(qTableRef, newQTable);
      return newQTable;
    }
  } catch (error) {
    console.error('Error getting Q-table:', error);
    return initializeQTable();
  }
};

/**
 * Update Q-learning model based on performance
 */
export const updateQLearning = async (
  userId,
  algorithmId,
  performanceData
) => {
  try {
    const { accuracy, responseTime, hintsUsed, isCorrect } = performanceData;

    // Get current Q-table
    const qTable = await getQTable(userId, algorithmId);

    // Get current state
    const currentState = getState(accuracy, responseTime, hintsUsed);

    // Calculate reward
    const reward = calculateReward(isCorrect, responseTime, hintsUsed);

    // Get next state (simulated future state after this attempt)
    // For simplicity, we'll use the same metrics
    const nextState = currentState;

    // Select best action
    const action = selectAction(qTable, currentState);

    // Update Q-value
    const updatedQTable = updateQValue(
      qTable,
      currentState,
      action,
      reward,
      nextState
    );

    // Save updated Q-table
    const qTableRef = ref(
      database,
      `algomaster/users/${userId}/qlearning/${algorithmId}`
    );
    await set(qTableRef, updatedQTable);

    return { action, reward, state: currentState };
  } catch (error) {
    console.error('Error updating Q-learning:', error);
    throw error;
  }
};

/**
 * Get recommended difficulty adjustment
 */
export const getRecommendedDifficulty = async (
  userId,
  algorithmId,
  currentDifficulty,
  performanceData
) => {
  try {
    const { accuracy, responseTime, hintsUsed } = performanceData;

    // Get Q-table
    const qTable = await getQTable(userId, algorithmId);

    // Get current state
    const currentState = getState(accuracy, responseTime, hintsUsed);

    // Select best action
    const action = selectAction(qTable, currentState, 0); // No exploration for recommendation

    // Adjust difficulty based on action
    const { ACTIONS } = Q_LEARNING;
    let newDifficulty = currentDifficulty;

    if (action === ACTIONS.INCREASE && currentDifficulty < 5) {
      newDifficulty = currentDifficulty + 1;
    } else if (action === ACTIONS.DECREASE && currentDifficulty > 1) {
      newDifficulty = currentDifficulty - 1;
    }

    return {
      recommendedDifficulty: newDifficulty,
      action,
      reason: getActionReason(action, accuracy, responseTime, hintsUsed),
    };
  } catch (error) {
    console.error('Error getting recommended difficulty:', error);
    return {
      recommendedDifficulty: currentDifficulty,
      action: Q_LEARNING.ACTIONS.MAINTAIN,
      reason: 'Maintaining current difficulty',
    };
  }
};

/**
 * Get human-readable reason for action
 */
const getActionReason = (action, accuracy, responseTime, hintsUsed) => {
  const { ACTIONS } = Q_LEARNING;

  if (action === ACTIONS.INCREASE) {
    return `Strong performance (${accuracy}% accuracy, ${responseTime}s response time) - Increasing challenge`;
  } else if (action === ACTIONS.DECREASE) {
    return `Need more practice (${accuracy}% accuracy, ${hintsUsed} hints used) - Simplifying content`;
  } else {
    return 'Maintaining current difficulty level';
  }
};

export { getState, calculateReward };
