const UserStats = ({ totalChallenges, totalScore, level }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Stats</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Level</span>
          <span className="text-2xl font-bold text-primary-600">{level}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Algorithms Attempted</span>
          <span className="text-xl font-semibold text-gray-900">
            {totalChallenges}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Score</span>
          <span className="text-xl font-semibold text-gray-900">{totalScore}</span>
        </div>
      </div>
    </div>
  );
};

export default UserStats;
