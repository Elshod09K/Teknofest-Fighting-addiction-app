import { useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isAnonymous,
    isLoading,
    error,
    setUser,
    updateUser,
    registerWithEmail,
    loginWithEmail,
    loginAnonymously,
    logout,
    refreshToken,
    sendPasswordReset,
    updateConsent,
    updateKVKK,
    updateTheme,
    updateLanguage,
    completeOnboarding,
    updateStreak,
    incrementInterventions,
    addReferral,
    addBadge,
    setLoading,
    setError,
  } = useAuthStore();

  const login = useCallback(async (email: string, password: string) => {
    return loginWithEmail(email, password);
  }, [loginWithEmail]);

  const register = useCallback(async (email: string, password: string) => {
    return registerWithEmail(email, password);
  }, [registerWithEmail]);

  const guestLogin = useCallback(async () => {
    return loginAnonymously();
  }, [loginAnonymously]);

  const signOut = useCallback(async () => {
    return logout();
  }, [logout]);

  const resetPassword = useCallback(async (email: string) => {
    return sendPasswordReset(email);
  }, [sendPasswordReset]);

  const giveConsent = useCallback((consent: boolean) => {
    updateConsent(consent);
  }, [updateConsent]);

  const acceptKVKK = useCallback((accepted: boolean) => {
    updateKVKK(accepted);
  }, [updateKVKK]);

  const changeTheme = useCallback((theme: 'light' | 'dark' | 'system') => {
    updateTheme(theme);
  }, [updateTheme]);

  const changeLanguage = useCallback((language: 'tr' | 'en') => {
    updateLanguage(language);
  }, [updateLanguage]);

  const finishOnboarding = useCallback(() => {
    completeOnboarding();
  }, [completeOnboarding]);

  const addStreak = useCallback((days: number) => {
    updateStreak(days);
  }, [updateStreak]);

  const addIntervention = useCallback(() => {
    incrementInterventions();
  }, [incrementInterventions]);

  const addReferralCount = useCallback(() => {
    addReferral();
  }, [addReferral]);

  const earnBadge = useCallback((badgeId: string) => {
    addBadge(badgeId);
  }, [addBadge]);

  return {
    // State
    user,
    isAuthenticated,
    isAnonymous,
    isLoading,
    error,

    // Actions
    login,
    register,
    guestLogin,
    signOut,
    resetPassword,
    giveConsent,
    acceptKVKK,
    changeTheme,
    changeLanguage,
    finishOnboarding,
    addStreak,
    addIntervention,
    addReferralCount,
    earnBadge,
    refreshToken,
    setError,
  };
};

export default useAuth;