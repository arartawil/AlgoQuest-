import { getUserBadgesWithDetails } from '../../services/gamificationService';

const RecentBadges = ({ badges }) => {
  const recentBadges = getUserBadgesWithDetails(badges.slice(-3));

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Badges</h3>
      {recentBadges.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">🎯</div>
          <p>Complete challenges to earn badges!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentBadges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center p-3 bg-gray-50 rounded-lg"
            >
              <div className="text-3xl mr-3">{badge.icon}</div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{badge.name}</div>
                <div className="text-xs text-gray-600">{badge.description}</div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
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
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentBadges;
