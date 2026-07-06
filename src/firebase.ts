import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp, Timestamp, collection, addDoc } from 'firebase/firestore';
import { getAI } from 'firebase/ai';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const ai = getAI(app);

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: Timestamp;
  role: 'user' | 'editor' | 'admin' | 'owner';
}

// Hard-coded owner email — bootstraps owner permissions without manual Firestore edits.
export const OWNER_EMAIL = 'raphdafemomoh@gmail.com';

export const canWriteTutorials = (
  email: string | null | undefined,
  role: UserProfile['role'] | null | undefined
): boolean => {
  if (!email) return false;
  if (email.toLowerCase() === OWNER_EMAIL.toLowerCase()) return true;
  return role === 'editor' || role === 'owner' || role === 'admin';
};

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user profile exists, if not create it
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        role: 'user'
      });
    }
    
    return user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

export const logout = () => signOut(auth);

export const logLabActivity = async (
  userId: string | null | undefined,
  userName: string | null | undefined,
  userEmail: string | null | undefined,
  projectId: string,
  projectTitle: string,
  type: 'play' | 'complete'
) => {
  if (!userEmail) return;
  try {
    const activityRef = collection(db, 'lab_user_activity');
    await addDoc(activityRef, {
      userId: userId || '',
      userName: userName || '',
      userEmail: userEmail,
      projectId,
      projectTitle,
      type,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error("Error logging lab activity:", error);
  }
};
