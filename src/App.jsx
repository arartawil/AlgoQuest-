import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import { GameProvider } from './context/GameContext';

// Components
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Dashboard from './components/Dashboard/Dashboard';
import LearningPath from './components/Learning/LearningPath';
import ChallengeInterface from './components/Learning/ChallengeInterface';
import Leaderboard from './components/Gamification/Leaderboard';
import BadgesCollection from './components/Gamification/BadgesCollection';
import Navigation from './components/Common/Navigation';
import Notification from './components/Common/Notification';

function App() {
  return (
    <Router>
      <AuthProvider>
        <UserProvider>
          <GameProvider>
            <div className="min-h-screen bg-gray-50">
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Protected Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Navigation />
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/learning"
                  element={
                    <ProtectedRoute>
                      <Navigation />
                      <LearningPath />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/challenge/:algorithmId"
                  element={
                    <ProtectedRoute>
                      <Navigation />
                      <ChallengeInterface />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/leaderboard"
                  element={
                    <ProtectedRoute>
                      <Navigation />
                      <Leaderboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/badges"
                  element={
                    <ProtectedRoute>
                      <Navigation />
                      <BadgesCollection />
                    </ProtectedRoute>
                  }
                />

                {/* Redirect */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>

              {/* Global Notifications */}
              <Notification />
            </div>
          </GameProvider>
        </UserProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
