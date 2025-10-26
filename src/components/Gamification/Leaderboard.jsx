import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLeaderboard } from '../../hooks/useLeaderboard';
import { LEADERBOARD_TYPES } from '../../utils/constants';

const Leaderboard = () => {
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState(LEADERBOARD_TYPES.ALL_TIME);
  const { leaderboard, userRank, loading } = useLeaderboard(selectedType, user?.uid);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Leaderboard</h1>

        {/* Type Selection */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSelectedType(LEADERBOARD_TYPES.ALL_TIME)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedType === LEADERBOARD_TYPES.ALL_TIME
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Time
          </button>
          <button
            onClick={() => setSelectedType(LEADERBOARD_TYPES.MONTHLY)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedType === LEADERBOARD_TYPES.MONTHLY
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setSelectedType(LEADERBOARD_TYPES.WEEKLY)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedType === LEADERBOARD_TYPES.WEEKLY
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Weekly
          </button>
        </div>

        {/* User Rank */}
        {userRank && (
          <div className="card mb-6 bg-gradient-to-r from-primary-50 to-accent-50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Your Rank</h3>
                <p className="text-sm text-gray-600">Keep climbing!</p>
              </div>
              <div className="text-4xl font-bold text-primary-600">#{userRank}</div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No rankings available yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rank
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      XP
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {leaderboard.map((entry) => (
                    <tr
                      key={entry.userId}
                      className={
                        entry.userId === user?.uid
                          ? 'bg-primary-50'
                          : 'hover:bg-gray-50'
                      }
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {entry.rank <= 3 ? (
                            <span className="text-2xl">
                              {entry.rank === 1
                                ? '🥇'
                                : entry.rank === 2
                                ? '🥈'
                                : '🥉'}
                            </span>
                          ) : (
                            <span className="text-sm font-medium text-gray-900">
                              #{entry.rank}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-gray-900">
                            {entry.displayName}
                            {entry.userId === user?.uid && (
                              <span className="ml-2 text-xs text-primary-600">
                                (You)
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{entry.level}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-primary-600">
                          {entry.xp.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
