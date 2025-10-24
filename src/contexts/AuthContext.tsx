'use client';

import { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { User as AppUser, Society } from '@/lib/types';
import { createSociety as createNewSociety } from '@/lib/data';
import { useRouter } from 'next/navigation';
import {
  useUser,
  useAuth as useFirebaseAuth,
  useFirestore,
  FirestorePermissionError,
  errorEmitter
} from '@/firebase';
import {
  signOut,
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: AppUser | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (email: string, password: string) => Promise<void>;
  updateUserProfile: (userId: string, profileData: Partial<AppUser>) => Promise<AppUser | null>;
  createSociety: (name: string) => Promise<Society | null>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useFirebaseAuth();

  // This hook handles the raw Firebase user and loading state
  const { user: firebaseUser, isUserLoading, userError } = useUser();
  const [isProfileLoading, setIsProfileLoading] = useState(true);

  // This effect runs when the Firebase user object changes.
  // It fetches the user's profile from Firestore.
  useEffect(() => {
    const fetchUserProfile = async (user: FirebaseUser) => {
      setIsProfileLoading(true);
      const userDocRef = doc(firestore, 'users', user.uid);
      try {
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setAppUser({ id: userDoc.id, ...userDoc.data() } as AppUser);
        } else {
          // If the profile doesn't exist yet (e.g., during signup),
          // we set a temporary profile. It'll be completed in the setup page.
          setAppUser({
            id: user.uid,
            email: user.email!,
            name: '',
            flatNumber: '',
            avatarUrl: `https://picsum.photos/seed/user${user.uid}/200/200`,
            societyId: '',
            points: 0,
            language: 'en',
          });
        }
      } catch (e) {
         const contextualError = new FirestorePermissionError({
          operation: 'get',
          path: userDocRef.path,
        });
        errorEmitter.emit('permission-error', contextualError);
      } finally {
        setIsProfileLoading(false);
      }
    };

    if (firebaseUser) {
      fetchUserProfile(firebaseUser);
    } else if (!isUserLoading) {
      setAppUser(null); // No firebase user, so no app user
      setIsProfileLoading(false);
    }
  }, [firebaseUser, isUserLoading, firestore]);

  const login = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  },[auth]);

  const logout = useCallback(async () => {
    await signOut(auth);
    setAppUser(null);
    router.push('/login');
  }, [auth, router]);

  const signup = useCallback(async (email: string, password: string): Promise<void> => {
    await createUserWithEmailAndPassword(auth, email, password);
  }, [auth]);

  const updateUserProfile = async (userId: string, profileData: Partial<AppUser>) => {
    setIsProfileLoading(true);
    const userDocRef = doc(firestore, 'users', userId);
    
    // Fetch existing data to merge, if it exists
    const docSnap = await getDoc(userDocRef).catch(e => {
        const contextualError = new FirestorePermissionError({
          operation: 'get',
          path: userDocRef.path,
        });
        errorEmitter.emit('permission-error', contextualError);
        throw e;
    });

    const existingData = docSnap.exists() ? docSnap.data() : {};
    
    const newProfileData = {
        ...existingData,
        ...profileData,
    };

    setDoc(userDocRef, newProfileData, { merge: true }).catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'write',
          requestResourceData: newProfileData,
        })
      );
    });
    
    const updatedUser = { id: userId, ...newProfileData } as AppUser;
    setAppUser(updatedUser);
    setIsProfileLoading(false);
    return updatedUser;
  }
  
  const createSociety = async (name: string) => {
    // This still uses the mock data function. 
    // This would need to be migrated to Firestore in a subsequent step.
    const newSociety = createNewSociety(name);
    return newSociety;
  }

  // The overall loading state depends on both Firebase auth and profile fetching.
  const loading = isUserLoading || isProfileLoading;

  return (
    <AuthContext.Provider value={{ user: appUser, firebaseUser, loading, login, logout, signup, updateUserProfile, createSociety }}>
      {children}
    </AuthContext.Provider>
  );
};
