import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { ref, set, get } from 'firebase/database';
import { auth, database } from './firebaseConfig';

const googleProvider = new GoogleAuthProvider();

/**
 * Sign up a new user with email and password
 */
export const signUpWithEmail = async (email, password, displayName) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update profile with display name
    await updateProfile(user, { displayName });

    // Create initial user profile in database
    await createUserProfile(user.uid, {
      email: user.email,
      displayName: displayName || 'Anonymous',
      joinDate: Date.now(),
    });

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in with email and password
 */
export const signInWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in with Google
 */
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Check if user profile exists, if not create one
    const userRef = ref(database, `algomaster/users/${user.uid}`);
    const snapshot = await get(userRef);

    if (!snapshot.exists()) {
      await createUserProfile(user.uid, {
        email: user.email,
        displayName: user.displayName || 'Anonymous',
        joinDate: Date.now(),
        avatar: user.photoURL || null,
      });
    }

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign out the current user
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

/**
 * Send password reset email
 */
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw error;
  }
};

/**
 * Create initial user profile in database
 */
const createUserProfile = async (userId, profileData) => {
  const userRef = ref(database, `algomaster/users/${userId}`);

  const initialData = {
    profile: {
      email: profileData.email,
      displayName: profileData.displayName,
      avatar: profileData.avatar || null,
      joinDate: profileData.joinDate,
    },
    gamification: {
      xp: 0,
      level: 1,
      badges: [],
      streaks: 0,
      totalScore: 0,
    },
    progress: {},
    timestamps: {
      lastActive: Date.now(),
      lastChallenge: null,
    },
  };

  await set(userRef, initialData);
};

/**
 * Get current user
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};
