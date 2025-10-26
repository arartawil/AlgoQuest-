import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUser } from '../../context/UserContext';
import { useGame } from '../../context/GameContext';
import { sampleAlgorithms } from '../../data/sampleAlgorithms';
import { calculateXP } from '../../utils/xpCalculator';
import {
  addXP,
  updateAlgorithmProgress,
  updateStreak,
} from '../../services/userService';
import { updateLeaderboardEntry } from '../../services/leaderboardService';
import { checkAndAwardBadges } from '../../services/gamificationService';

const ChallengeInterface = () => {
  const { algorithmId } = useParams();
  const { user } = useAuth();
  const { userData, refreshUserData } = useUser();
  const { showXPNotification, showBadgeNotification, showStreakNotification } =
    useGame();
  const navigate = useNavigate();

  const [algorithm, setAlgorithm] = useState(null);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load algorithm
    const algo = sampleAlgorithms[algorithmId];
    if (algo) {
      setAlgorithm({ id: algorithmId, ...algo });
    }
  }, [algorithmId]);

  useEffect(() => {
    // Timer
    let interval;
    if (timerActive && !showResult) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, showResult]);

  if (!algorithm) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Algorithm not found</h2>
          <button
            onClick={() => navigate('/learning')}
            className="mt-4 btn-primary"
          >
            Back to Learning Path
          </button>
        </div>
      </div>
    );
  }

  const currentChallenge = algorithm.challenges[currentChallengeIndex];

  const handleAnswerSelect = (index) => {
    if (!showResult) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = async () => {
    if (selectedAnswer === null) return;

    setTimerActive(false);
    const correct = selectedAnswer === currentChallenge.correct;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setLoading(true);
      try {
        // Calculate XP
        const hasStreak = userData?.gamification?.streaks > 0;
        const earnedXP = calculateXP(
          true,
          timeElapsed,
          hintsUsed,
          currentChallenge.timeLimit,
          hasStreak
        );

        // Add XP
        const { newLevel } = await addXP(user.uid, earnedXP);

        // Update progress
        await updateAlgorithmProgress(user.uid, algorithmId, {
          correct: true,
          time: timeElapsed,
          hintsUsed,
          difficulty: algorithm.baseDifficulty,
          completed: currentChallengeIndex === algorithm.challenges.length - 1,
        });

        // Update streak
        const newStreak = await updateStreak(user.uid);

        // Refresh user data
        await refreshUserData();

        // Update leaderboard
        const updatedUserData = await refreshUserData();
        if (updatedUserData) {
          await updateLeaderboardEntry(user.uid, updatedUserData);
        }

        // Check for badges
        const newBadges = await checkAndAwardBadges(user.uid, userData);

        // Show notifications
        showXPNotification(earnedXP, newLevel);
        if (newStreak > (userData?.gamification?.streaks || 0)) {
          showStreakNotification(newStreak);
        }
        newBadges.forEach((badge) => showBadgeNotification(badge));
      } catch (error) {
        console.error('Error updating progress:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleNextChallenge = () => {
    if (currentChallengeIndex < algorithm.challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
      resetChallenge();
    } else {
      navigate('/learning');
    }
  };

  const resetChallenge = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setHintsUsed(0);
    setShowHint(false);
    setTimeElapsed(0);
    setTimerActive(true);
  };

  const handleShowHint = () => {
    if (!showHint && hintsUsed < currentChallenge.hints.length) {
      setShowHint(true);
      setHintsUsed(hintsUsed + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/learning')}
            className="text-primary-600 hover:text-primary-700 mb-4"
          >
            ← Back to Learning Path
          </button>
          <h1 className="text-3xl font-bold text-gray-900">{algorithm.name}</h1>
          <p className="text-gray-600 mt-2">{algorithm.description}</p>
        </div>

        {/* Progress */}
        <div className="card mb-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-gray-600">
                Challenge {currentChallengeIndex + 1} of{' '}
                {algorithm.challenges.length}
              </span>
              <div className="w-64 bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${
                      ((currentChallengeIndex + 1) / algorithm.challenges.length) *
                      100
                    }%`,
                  }}
                ></div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Time</div>
              <div className="text-2xl font-bold text-gray-900">
                {Math.floor(timeElapsed / 60)}:
                {(timeElapsed % 60).toString().padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Challenge */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {currentChallenge.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentChallenge.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-lg border-2 transition ${
                  selectedAnswer === index
                    ? showResult
                      ? isCorrect
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-primary-500 bg-primary-50'
                    : showResult && index === currentChallenge.correct
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center">
                  <span className="font-semibold mr-3 text-gray-500">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="text-gray-900">{option}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Hint Button */}
          {!showResult &&
            currentChallenge.hints &&
            hintsUsed < currentChallenge.hints.length && (
              <button
                onClick={handleShowHint}
                className="btn-secondary mb-4"
              >
                💡 Show Hint ({hintsUsed}/{currentChallenge.hints.length})
              </button>
            )}

          {/* Hint Display */}
          {showHint && currentChallenge.hints && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <p className="text-yellow-900">
                💡 {currentChallenge.hints[hintsUsed - 1]}
              </p>
            </div>
          )}

          {/* Result */}
          {showResult && (
            <div
              className={`p-4 rounded-lg mb-4 ${
                isCorrect
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              <h3
                className={`font-semibold mb-2 ${
                  isCorrect ? 'text-green-900' : 'text-red-900'
                }`}
              >
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </h3>
              <p
                className={isCorrect ? 'text-green-800' : 'text-red-800'}
              >
                {currentChallenge.explanation}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            {!showResult ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null || loading}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Answer'}
              </button>
            ) : (
              <button
                onClick={handleNextChallenge}
                className="btn-primary flex-1"
              >
                {currentChallengeIndex < algorithm.challenges.length - 1
                  ? 'Next Challenge'
                  : 'Complete'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeInterface;
