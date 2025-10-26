# AlgoMaster - Gamified Adaptive Algorithm Learning Platform

AlgoMaster is a full-stack web application that transforms algorithm learning into an engaging, adaptive experience using React.js and Firebase. The platform leverages Q-Learning for adaptive difficulty adjustment and incorporates comprehensive gamification elements.

## Features

### Core Features
- **Adaptive Learning Engine**: Q-Learning algorithm that adjusts difficulty based on user performance
- **Gamification**: XP system, levels, badges, streaks, and leaderboards
- **Algorithm Challenges**: Interactive quizzes covering sorting, searching, graph algorithms, and more
- **Real-time Feedback**: Instant scoring, explanations, and hint system
- **Progress Tracking**: Detailed analytics and performance metrics

### Gamification Elements
- **XP & Levels**: 100 levels with exponential XP progression
- **Badge System**: 20+ badges across 4 rarity tiers (Common, Uncommon, Rare, Legendary)
- **Leaderboards**: Weekly, Monthly, and All-Time rankings
- **Streaks**: Daily learning streak tracking with bonuses
- **Real-time Notifications**: XP gains, level ups, badge unlocks

### Adaptive System
- **State-Action-Reward Model**: Tracks accuracy, response time, and hint usage
- **Dynamic Difficulty**: Automatically adjusts challenge difficulty
- **Personalized Learning Path**: Tailored to individual performance

## Tech Stack

- **Frontend**: React.js, Tailwind CSS
- **Backend**: Firebase (Authentication, Realtime Database)
- **State Management**: React Context API
- **Routing**: React Router v6
- **Charts**: Recharts
- **Authentication**: Email/Password, Google OAuth

## Project Structure

```
src/
├── components/
│   ├── Auth/              # Login, SignUp, ProtectedRoute
│   ├── Dashboard/         # Dashboard, UserStats, StreakDisplay, RecentBadges
│   ├── Learning/          # LearningPath, ChallengeInterface
│   ├── Gamification/      # Leaderboard, BadgesCollection, LevelProgress
│   └── Common/            # Navigation, Notification, LoadingSpinner
├── context/
│   ├── AuthContext.jsx    # Authentication context
│   ├── UserContext.jsx    # User data context
│   └── GameContext.jsx    # Game state and notifications
├── services/
│   ├── firebaseConfig.js  # Firebase initialization
│   ├── authService.js     # Authentication services
│   ├── userService.js     # User data management
│   ├── algorithmService.js # Algorithm data
│   ├── leaderboardService.js # Leaderboard management
│   ├── qLearningEngine.js # Q-Learning adaptive engine
│   └── gamificationService.js # Badge and reward logic
├── hooks/
│   ├── useLeaderboard.js  # Leaderboard hook
│   └── useAdaptiveDifficulty.js # Adaptive difficulty hook
├── utils/
│   ├── constants.js       # App constants
│   ├── xpCalculator.js    # XP and level calculations
│   └── learningGainCalculator.js # Learning metrics
├── data/
│   └── sampleAlgorithms.js # Sample algorithm data
└── App.jsx               # Main app component
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AlgoQuest-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**

   a. Create a Firebase project at https://console.firebase.google.com

   b. Enable the following services:
      - Authentication (Email/Password, Google)
      - Realtime Database

   c. Copy `.env.example` to `.env`:
      ```bash
      cp .env.example .env
      ```

   d. Fill in your Firebase credentials in `.env`:
      ```
      VITE_FIREBASE_API_KEY=your_api_key
      VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
      VITE_FIREBASE_DATABASE_URL=https://your_project_id.firebaseio.com
      VITE_FIREBASE_PROJECT_ID=your_project_id
      VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
      VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
      VITE_FIREBASE_APP_ID=your_app_id
      ```

4. **Configure Firebase Security Rules**

   In your Firebase Console, go to Realtime Database > Rules and paste:
   ```json
   {
     "rules": {
       "algomaster": {
         "users": {
           "$uid": {
             ".read": "$uid === auth.uid",
             ".write": "$uid === auth.uid"
           }
         },
         "leaderboards": {
           ".read": true,
           ".write": "auth != null"
         },
         "algorithms": {
           ".read": true,
           ".write": false
         }
       }
     }
   }
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## Usage

### Getting Started
1. **Sign Up**: Create an account using email/password or Google OAuth
2. **Explore Dashboard**: View your XP, level, streak, and recent achievements
3. **Start Learning**: Navigate to Learning Path and select an algorithm
4. **Complete Challenges**: Answer questions, use hints strategically, and earn XP
5. **Track Progress**: Monitor your performance in Analytics
6. **Compete**: Climb the leaderboard and unlock badges

### Tips for Maximum XP
- Answer quickly for speed bonuses
- Avoid using hints when possible
- Maintain daily streaks
- Aim for perfect scores (no hints + fast time)

## Database Schema

The Firebase Realtime Database follows this structure:

```
algomaster/
├── users/
│   └── {userId}/
│       ├── profile/
│       │   ├── email
│       │   ├── displayName
│       │   ├── avatar
│       │   └── joinDate
│       ├── gamification/
│       │   ├── xp
│       │   ├── level
│       │   ├── badges[]
│       │   ├── streaks
│       │   └── totalScore
│       ├── progress/
│       │   └── {algorithmId}/
│       │       ├── attempts
│       │       ├── correct
│       │       ├── accuracy
│       │       ├── avgTime
│       │       ├── hintUsage
│       │       └── difficulty
│       └── qlearning/
│           └── {algorithmId}/
│               └── {state}/
│                   └── {action}: qValue
├── leaderboards/
│   ├── weekly/
│   ├── monthly/
│   └── allTime/
└── algorithms/
    └── {algorithmId}/
        ├── name
        ├── description
        ├── category
        ├── baseDifficulty
        └── challenges[]
```

## Q-Learning Implementation

### State Space
- **Accuracy**: Low (<60%), Medium (60-80%), High (>80%)
- **Response Time**: Slow (>30s), Medium (10-30s), Fast (<10s)
- **Hint Usage**: None (0), Few (1-2), Many (3+)

### Action Space
- Decrease Difficulty
- Maintain Difficulty
- Increase Difficulty

### Reward Function
```
if correct:
  reward = 1.0 - (hints_used * 0.1) - (response_time / 300)
else:
  reward = -0.5
```

### Bellman Update
```
Q(s,a) ← Q(s,a) + α[r + γ*max(Q(s',a')) - Q(s,a)]
where α = 0.1 (learning rate), γ = 0.9 (discount factor)
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Adding New Algorithms

To add new algorithms, edit `src/data/sampleAlgorithms.js`:

```javascript
'algorithm-id': {
  name: 'Algorithm Name',
  description: 'Description...',
  category: 'sorting', // or searching, graph, etc.
  baseDifficulty: 2,   // 1-5
  challenges: [
    {
      id: 'challenge-1',
      type: 'multiple-choice',
      question: 'Question text?',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correct: 0,  // Index of correct answer
      explanation: 'Explanation of the answer',
      timeLimit: 120,  // seconds
      hints: ['Hint 1', 'Hint 2']
    }
  ]
}
```

## Future Enhancements

- [ ] Analytics dashboard with charts and heatmaps
- [ ] Multiplayer challenges
- [ ] Social features (follow users, share achievements)
- [ ] AI-powered hints using OpenAI API
- [ ] Voice-guided explanations
- [ ] Discussion forums
- [ ] Certificate generation
- [ ] Mobile app (React Native)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- React.js team for the amazing framework
- Firebase for backend infrastructure
- Tailwind CSS for styling utilities
- All contributors and algorithm enthusiasts

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Learning! Master algorithms the fun way with AlgoMaster!**
