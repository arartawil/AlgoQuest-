import { useUser } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';
import UserStats from './UserStats';
import StreakDisplay from './StreakDisplay';
import RecentBadges from './RecentBadges';
import LevelProgress from '../Gamification/LevelProgress';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { userData, loading } = useUser();
  const { user } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Loading your profile...</h2>
        </div>
      </div>
    );
  }

  const { profile, gamification, progress } = userData;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {profile.displayName}!
          </h1>
          <p className="text-gray-600 mt-2">
            Continue your learning journey and master algorithms
          </p>
        </div>

        {/* Level Progress */}
        <div className="mb-8">
          <LevelProgress xp={gamification.xp} />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StreakDisplay streak={gamification.streaks} />
          <UserStats
            totalChallenges={Object.keys(progress || {}).length}
            totalScore={gamification.totalScore}
            level={gamification.level}
          />
          <RecentBadges badges={gamification.badges || []} />
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/learning"
              className="p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition text-center"
            >
              <div className="text-3xl mb-2">📚</div>
              <div className="font-semibold text-primary-700">Start Learning</div>
            </Link>
            <Link
              to="/leaderboard"
              className="p-4 bg-accent-50 rounded-lg hover:bg-accent-100 transition text-center"
            >
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-semibold text-accent-700">Leaderboard</div>
            </Link>
            <Link
              to="/badges"
              className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition text-center"
            >
              <div className="text-3xl mb-2">🎖️</div>
              <div className="font-semibold text-yellow-700">My Badges</div>
            </Link>
            <Link
              to="/analytics"
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition text-center"
            >
              <div className="text-3xl mb-2">📊</div>
              <div className="font-semibold text-green-700">Analytics</div>
            </Link>
          </div>
        </div>

        {/* Progress Overview */}
        {progress && Object.keys(progress).length > 0 && (
          <div className="card mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Recent Progress
            </h2>
            <div className="space-y-3">
              {Object.entries(progress)
                .slice(0, 5)
                .map(([algorithmId, data]) => (
                  <div
                    key={algorithmId}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{algorithmId}</div>
                      <div className="text-sm text-gray-600">
                        {data.attempts} attempts • {data.accuracy}% accuracy
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-primary-600">
                        Level {data.difficulty}
                      </div>
                      {data.completed && (
                        <div className="text-xs text-green-600">Completed</div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
