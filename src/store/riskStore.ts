import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RiskProfile, RiskLevel, RiskFactor, RiskAssessmentSnapshot, MLPrediction, AddictionType } from '@/types';

interface RiskState {
  riskProfile: RiskProfile | null;
  mlPrediction: MLPrediction | null;
  assessmentHistory: RiskAssessmentSnapshot[];
  isLoading: boolean;
  error: string | null;

  loadRiskProfile: () => Promise<void>;
  saveRiskProfile: (profile: RiskProfile) => Promise<void>;
  updateRiskLevel: (level: RiskLevel, score: number) => void;
  addRiskFactor: (factor: RiskFactor) => void;
  removeRiskFactor: (factorId: string) => void;
  addAssessmentSnapshot: (snapshot: RiskAssessmentSnapshot) => void;
  setMLPrediction: (prediction: MLPrediction) => void;
  clearRiskProfile: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useRiskStore = create<RiskState>()(
  persist(
    (set, get) => ({
      riskProfile: null,
      mlPrediction: null,
      assessmentHistory: [],
      isLoading: false,
      error: null,

      loadRiskProfile: async () => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Load from Firebase Firestore
          // const doc = await firestore().collection('riskProfiles').doc(userId).get();
          // if (doc.exists) set({ riskProfile: doc.data() });
          set({ isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },

      saveRiskProfile: async (profile) => {
        try {
          // TODO: Save to Firebase Firestore
          // await firestore().collection('riskProfiles').doc(userId).set(profile);
          set({ riskProfile: profile });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      updateRiskLevel: (level, score) => {
        const current = get().riskProfile;
        if (current) {
          const trend = score > current.score ? 'worsening' : score < current.score ? 'improving' : 'stable';
          const updated = {
            ...current,
            currentLevel: level,
            score,
            trend: trend as 'improving' | 'stable' | 'worsening',
            lastAssessment: new Date(),
            assessmentHistory: [
              ...current.assessmentHistory,
              { date: new Date(), level, score, factors: current.factors },
            ].slice(-50),
          };
          set({ riskProfile: updated });
          get().saveRiskProfile(updated);
        }
      },

      addRiskFactor: (factor) => {
        const current = get().riskProfile;
        if (current) {
          const updated = {
            ...current,
            factors: [...current.factors.filter((f) => f.id !== factor.id), factor],
          };
          set({ riskProfile: updated });
          get().saveRiskProfile(updated);
        }
      },

      removeRiskFactor: (factorId) => {
        const current = get().riskProfile;
        if (current) {
          const updated = {
            ...current,
            factors: current.factors.filter((f) => f.id !== factorId),
          };
          set({ riskProfile: updated });
          get().saveRiskProfile(updated);
        }
      },

      addAssessmentSnapshot: (snapshot) => {
        set((state) => ({
          assessmentHistory: [snapshot, ...state.assessmentHistory].slice(-100),
        }));
      },

      setMLPrediction: (prediction) => {
        set({ mlPrediction: prediction });
      },

      clearRiskProfile: () => {
        set({ riskProfile: null, mlPrediction: null, assessmentHistory: [] });
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'risk-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        riskProfile: state.riskProfile,
        assessmentHistory: state.assessmentHistory,
      }),
    }
  )
);

// Helper functions
export function createInitialRiskProfile(): RiskProfile {
  return {
    currentLevel: 'low',
    score: 0,
    factors: [],
    lastAssessment: new Date(),
    trend: 'stable',
    subtypeScores: {
      substance: 0,
      digital_gaming: 0,
      digital_social_media: 0,
      gambling: 0,
      alcohol: 0,
      tobacco: 0,
      other: 0,
    },
    assessmentHistory: [],
  };
}

export function calculateRiskScore(factors: RiskFactor[]): number {
  if (factors.length === 0) return 0;
  const weightedSum = factors.reduce((sum, f) => sum + f.weight * f.value, 0);
  const totalWeight = factors.reduce((sum, f) => sum + f.weight, 0);
  return Math.round((weightedSum / totalWeight) * 100);
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 75) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 25) return 'moderate';
  return 'low';
}

export function getSubtypeRisk(
  factors: RiskFactor[],
  type: AddictionType
): number {
  const relevantFactors = factors.filter(
    (f) =>
      f.type === 'behavioral' ||
      (f.type === 'psychological' && f.name.toLowerCase().includes(type.replace('_', ' ')))
  );
  return calculateRiskScore(relevantFactors);
}