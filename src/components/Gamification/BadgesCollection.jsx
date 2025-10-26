import { useUser } from '../../context/UserContext';
import { BADGES, getUserBadgesWithDetails } from '../../services/gamificationService';

const BadgesCollection = () => {
  const { userData, loading } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const userBadges = userData?.gamification?.badges || [];
  const earnedBadges = getUserBadgesWithDetails(userBadges);
  const allBadges = Object.values(BADGES);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Badge Collection</h1>

        {/* Stats */}
        <div className="card mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Your Progress</h2>
              <p className="text-gray-600 mt-1">
                Collect badges by completing challenges and achieving milestones
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary-600">
                {earnedBadges.length} / {allBadges.length}
              </div>
              <div className="text-sm text-gray-500">Badges Earned</div>
            </div>
          </div>
        </div>

        {/* Earned Badges */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Earned Badges ({earnedBadges.length})
          </h2>
          {earnedBadges.length === 0 ? (
            <div className="card text-center py-12 text-gray-500">
              <div className="text-6xl mb-4">🎯</div>
              <p>You haven't earned any badges yet. Start learning to unlock them!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="card hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-3">{badge.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {badge.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {badge.description}
                    </p>
                    <span
                      className={`inline-block text-xs px-3 py-1 rounded-full ${
                        badge.rarity === 'legendary'
                          ? 'bg-yellow-100 text-yellow-800'
                          : badge.rarity === 'rare'
                          ? 'bg-purple-100 text-purple-800'
                          : badge.rarity === 'uncommon'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {badge.rarity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Locked Badges */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Locked Badges ({allBadges.length - earnedBadges.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allBadges
              .filter((badge) => !userBadges.includes(badge.id))
              .map((badge) => (
                <div
                  key={badge.id}
                  className="card opacity-60 hover:opacity-80 transition-opacity"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-3 grayscale">{badge.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {badge.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {badge.description}
                    </p>
                    <span className="inline-block text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                      Locked
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgesCollection;
