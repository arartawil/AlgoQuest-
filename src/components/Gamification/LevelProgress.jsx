import { getXPProgress } from '../../utils/xpCalculator';

const LevelProgress = ({ xp }) => {
  const { currentLevel, currentLevelXP, nextLevelXP, progress } = getXPProgress(xp);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Level {currentLevel}</h3>
          <p className="text-sm text-gray-600">
            {currentLevelXP} / {nextLevelXP} XP
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">{xp}</div>
          <div className="text-xs text-gray-500">Total XP</div>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary-500 to-accent-500 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-right">{progress}% to next level</p>
    </div>
  );
};

export default LevelProgress;
