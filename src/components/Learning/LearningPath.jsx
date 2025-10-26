import { useState, useEffect } from 'react';
import { sampleAlgorithms } from '../../data/sampleAlgorithms';
import { useNavigate } from 'react-router-dom';
import { ALGORITHM_CATEGORIES, DIFFICULTY_LEVELS } from '../../utils/constants';

const LearningPath = () => {
  const [algorithms, setAlgorithms] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    // Convert sample algorithms to array
    const algoArray = Object.entries(sampleAlgorithms).map(([id, algo]) => ({
      id,
      ...algo,
    }));
    setAlgorithms(algoArray);
  }, []);

  const filteredAlgorithms = algorithms.filter((algo) => {
    const categoryMatch =
      selectedCategory === 'all' || algo.category === selectedCategory;
    const difficultyMatch =
      selectedDifficulty === 'all' ||
      algo.baseDifficulty === parseInt(selectedDifficulty);
    return categoryMatch && difficultyMatch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 1:
        return 'bg-green-100 text-green-800';
      case 2:
        return 'bg-blue-100 text-blue-800';
      case 3:
        return 'bg-yellow-100 text-yellow-800';
      case 4:
        return 'bg-orange-100 text-orange-800';
      case 5:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty) {
      case 1:
        return 'Beginner';
      case 2:
        return 'Easy';
      case 3:
        return 'Medium';
      case 4:
        return 'Hard';
      case 5:
        return 'Expert';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Learning Path</h1>

        {/* Filters */}
        <div className="card mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field"
              >
                <option value="all">All Categories</option>
                {Object.entries(ALGORITHM_CATEGORIES).map(([key, value]) => (
                  <option key={key} value={value}>
                    {key.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="input-field"
              >
                <option value="all">All Difficulties</option>
                {Object.entries(DIFFICULTY_LEVELS).map(([key, value]) => (
                  <option key={key} value={value}>
                    {key}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Algorithm Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlgorithms.map((algo) => (
            <div
              key={algo.id}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate(`/challenge/${algo.id}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {algo.name}
                </h3>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(
                    algo.baseDifficulty
                  )}`}
                >
                  {getDifficultyLabel(algo.baseDifficulty)}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {algo.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                  {algo.category}
                </span>
                <span className="text-xs text-gray-500">
                  {algo.challenges.length} challenge
                  {algo.challenges.length !== 1 ? 's' : ''}
                </span>
              </div>

              <button className="mt-4 w-full btn-primary">
                Start Challenge
              </button>
            </div>
          ))}
        </div>

        {filteredAlgorithms.length === 0 && (
          <div className="card text-center py-12 text-gray-500">
            <p>No algorithms found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningPath;
