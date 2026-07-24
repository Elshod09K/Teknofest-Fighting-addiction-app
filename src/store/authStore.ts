import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, AuthState } from '@/types';

interface AuthStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAnonymous: boolean;
  isLoading: boolean;
  error: string | null;
  isOnboardingComplete: boolean;

  // Auth state from AuthState
  userId: string | null;
  idToken: string | null;
  refreshTokenValue: string | null;
  expiresAt: number | null;

  setUser: (user: UserProfile | null) => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  registerWithEmail: (email: string, password: string) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  loginAnonymously: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updateConsent: (consent: boolean) => void;
  updateKVKK: (accepted: boolean) => void;
  updateTheme: (theme: 'light' | 'dark' | 'system') => void;
  updateLanguage: (language: 'tr' | 'en') => void;
  completeOnboarding: () => void;
  updateStreak: (days: number) => void;
  incrementInterventions: () => void;
  addReferral: () => void;
  addBadge: (badgeId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const initialAuthState: AuthState = {
  isAuthenticated: false,
  isAnonymous: false,
  userId: null,
  idToken: null,
  refreshTokenValue: null,
  expiresAt: null,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      ...initialAuthState,
      user: null,
      isLoading: false,
      error: null,
      isOnboardingComplete: false,

      setUser: (user) => set({ user, isAuthenticated: !!user, isOnboardingComplete: user?.onboardingCompleted ?? false }),

      updateUser: (updates) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, ...updates, updatedAt: new Date() }
            : null,
        })),

      registerWithEmail: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Implement with Firebase Auth
          // const { user } = await createUserWithEmailAndPassword(auth, email, password);
          // const idToken = await user.getIdToken();
          // set({ user: { ... }, isAuthenticated: true, isAnonymous: false, userId: user.uid, idToken });
          console.log('Register with email:', email);
        } catch (error: any) {
          set({ error: error.message || 'Bir hata oluştu' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      loginWithEmail: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Implement with Firebase Auth
          // const { user } = await signInWithEmailAndPassword(auth, email, password);
          // const idToken = await user.getIdToken();
          // set({ user: { ... }, isAuthenticated: true, isAnonymous: false, userId: user.uid, idToken });
          console.log('Login with email:', email);
        } catch (error: any) {
          set({ error: error.message || 'Bir hata oluştu' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      signInWithEmail: async (email: string, password: string) => {
        return get().loginWithEmail(email, password);
      },

      loginAnonymously: async () => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Implement with Firebase Auth
          // const { user } = await signInAnonymously(auth);
          // const anonymousId = `anon_${user.uid.slice(0, 8)}`;
          // const newUser = createAnonymousProfile(anonymousId);
          // set({ user: newUser, isAuthenticated: true, isAnonymous: true, userId: user.uid });
          console.log('Anonymous login');
        } catch (error: any) {
          set({ error: error.message || 'Misafir girişi yapılamadı' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      initializeAuth: async () => {
        // Check if user exists in persisted storage
        // This is handled by persist middleware, but we can add additional logic here
        const { user } = get();
        if (user) {
          set({ isAuthenticated: true, isAnonymous: !user.uid.startsWith('anon_'), isOnboardingComplete: user.onboardingCompleted });
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          // await signOut(auth);
          set({ ...initialAuthState, user: null, isOnboardingComplete: false });
        } catch (error: any) {
          set({ error: error.message });
        } finally {
          set({ isLoading: false });
        }
      },

      refreshToken: async () => {
        try {
          // const token = await auth.currentUser?.getIdToken(true);
          // set({ idToken: token });
        } catch (error) {
          console.error('Token refresh failed:', error);
        }
      },

      sendPasswordReset: async (email: string) => {
        // await sendPasswordResetEmail(auth, email);
        console.log('Password reset sent to:', email);
      },

      updateConsent: (consent) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, consentGiven: consent, consentDate: new Date(), updatedAt: new Date() }
            : null,
        })),

      updateKVKK: (accepted) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, kvkkAccepted: accepted, updatedAt: new Date() }
            : null,
        })),

      updateTheme: (themeMode) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, themeMode, updatedAt: new Date() }
            : null,
        })),

      updateLanguage: (language) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, language, updatedAt: new Date() }
            : null,
        })),

      completeOnboarding: () =>
        set((state) => ({
          user: state.user
            ? { ...state.user, onboardingCompleted: true, updatedAt: new Date() }
            : null,
          isOnboardingComplete: true,
        })),

      updateStreak: (days) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, streakDays: days, lastActiveDate: new Date(), updatedAt: new Date() }
            : null,
        })),

      incrementInterventions: () =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                totalInterventionsCompleted: state.user.totalInterventionsCompleted + 1,
                updatedAt: new Date(),
              }
            : null,
        })),

      addReferral: () =>
        set((state) => ({
          user: state.user
            ? { ...state.user, referralCount: state.user.referralCount + 1, updatedAt: new Date() }
            : null,
        })),

      addBadge: (badgeId) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                badgeIds: [...new Set([...state.user.badgeIds, badgeId])],
                updatedAt: new Date(),
              }
            : null,
        })),

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isAnonymous: state.isAnonymous,
        userId: state.user?.uid || null,
        // Don't persist tokens for security
      }),
    }
  )
);

// Helper to create anonymous profile
function createAnonymousProfile(anonymousId: string): UserProfile {
  return {
    uid: anonymousId,
    anonymousId,
    createdAt: new Date(),
    updatedAt: new Date(),
    language: 'tr',
    themeMode: 'system',
    primaryConcerns: [],
    onboardingCompleted: false,
    consentGiven: false,
    kvkkAccepted: false,
    notificationSettings: {
      dailyCheckIn: true,
      interventionReminders: true,
      circleActivity: true,
      riskAlerts: true,
      weeklyReport: true,
      quietHoursStart: '22:00',
      quietHoursEnd: '08:00',
    },
    streakDays: 0,
    lastActiveDate: new Date(),
    totalInterventionsCompleted: 0,
    referralCount: 0,
    badgeIds: [],
  };
}