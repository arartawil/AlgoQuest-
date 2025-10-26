import { useGame } from '../../context/GameContext';

const Notification = () => {
  const { notifications, removeNotification } = useGame();

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`max-w-sm p-4 rounded-lg shadow-lg animate-slide-in ${
            notification.type === 'xp'
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
              : notification.type === 'badge'
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900'
              : notification.type === 'streak'
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
              : 'bg-white text-gray-900'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {notification.type === 'xp' && (
                <span className="text-2xl">⭐</span>
              )}
              {notification.type === 'badge' && (
                <span className="text-2xl">{notification.badge?.icon || '🎖️'}</span>
              )}
              {notification.type === 'streak' && (
                <span className="text-2xl">🔥</span>
              )}
              <div>
                <p className="font-semibold">{notification.message}</p>
                {notification.badge && (
                  <p className="text-xs opacity-90">{notification.badge.description}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="ml-4 text-sm opacity-75 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notification;
