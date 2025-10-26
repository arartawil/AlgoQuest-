import { createContext, useContext, useState } from 'react';

const GameContext = createContext({});

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [currentChallenge, setCurrentChallenge] = useState(null);

  const addNotification = (notification) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, ...notification }]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const showXPNotification = (xp, newLevel = null) => {
    addNotification({
      type: 'xp',
      message: `+${xp} XP${newLevel ? ` - Level ${newLevel}!` : ''}`,
    });
  };

  const showBadgeNotification = (badge) => {
    addNotification({
      type: 'badge',
      message: `New Badge: ${badge.name}`,
      badge,
    });
  };

  const showStreakNotification = (streak) => {
    addNotification({
      type: 'streak',
      message: `${streak} Day Streak!`,
    });
  };

  const value = {
    notifications,
    currentChallenge,
    setCurrentChallenge,
    addNotification,
    removeNotification,
    showXPNotification,
    showBadgeNotification,
    showStreakNotification,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
