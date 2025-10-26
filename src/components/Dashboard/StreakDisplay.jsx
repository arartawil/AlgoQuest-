const StreakDisplay = ({ streak }) => {
  return (
    <div className="card bg-gradient-to-br from-orange-50 to-red-50">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Streak</h3>
      <div className="flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-2">🔥</div>
          <div className="text-4xl font-bold text-orange-600">{streak}</div>
          <div className="text-gray-600 mt-1">
            {streak === 1 ? 'day' : 'days'}
          </div>
        </div>
      </div>
      {streak >= 7 && (
        <div className="mt-4 text-center">
          <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
            {streak >= 30 ? 'Legendary Streak!' : 'Great Job!'}
          </span>
        </div>
      )}
    </div>
  );
};

export default StreakDisplay;
