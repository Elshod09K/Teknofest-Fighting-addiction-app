import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Intervention, InterventionProgress, InterventionType, AddictionType, DailyCheckIn } from '@/types';

interface InterventionState {
  interventions: Intervention[];
  todayInterventions: InterventionProgress[];
  completedInterventions: string[];
  dailyCheckIn: DailyCheckIn | null;
  isLoading: boolean;
  error: string | null;

  loadInterventions: (types?: InterventionType[], addictionTypes?: AddictionType[]) => Promise<void>;
  loadTodaysInterventions: () => Promise<void>;
  loadTodayInterventions: () => Promise<void>;
  startIntervention: (interventionId: string) => void;
  completeInterventionStep: (interventionId: string, stepId: string, response: any) => void;
  completeIntervention: (interventionId: string, rating?: number, helpfulness?: string) => void;
  skipIntervention: (interventionId: string) => void;
  saveDailyCheckIn: (checkIn: DailyCheckIn) => Promise<void>;
  loadDailyCheckIn: (date: Date) => Promise<DailyCheckIn | null>;
  getRecommendedInterventions: (riskLevel: string, concerns: AddictionType[]) => Intervention[];
  clearInterventions: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useInterventionStore = create<InterventionState>()(
  persist(
    (set, get) => ({
      interventions: [],
      todayInterventions: [],
      completedInterventions: [],
      dailyCheckIn: null,
      isLoading: false,
      error: null,

      loadInterventions: async (types, addictionTypes) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Load from Firebase Firestore with filters
          // const query = firestore().collection('interventions');
          // if (types?.length) query.where('type', 'in', types);
          // if (addictionTypes?.length) query.where('addictionTypes', 'array-contains-any', addictionTypes);
          // const snapshot = await query.get();
          // set({ interventions: snapshot.docs.map(doc => doc.data()) });
          set({ isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },

      loadTodaysInterventions: async () => {
        try {
          // TODO: Load today's assigned interventions from Firestore
          // const today = new Date().toISOString().split('T')[0];
          // const snapshot = await firestore()
          //   .collection('userInterventions')
          //   .doc(userId)
          //   .collection('daily')
          //   .doc(today)
          //   .get();
          // if (snapshot.exists) set({ todayInterventions: snapshot.data()?.interventions || [] });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      // Alias for singular name
      loadTodayInterventions: async () => {
        return get().loadTodaysInterventions();
      },

      startIntervention: (interventionId) => {
        const intervention = get().interventions.find((i) => i.id === interventionId);
        if (!intervention) return;

        const progress: InterventionProgress = {
          userId: '',
          interventionId,
          status: 'in_progress',
          startedAt: new Date(),
          responses: {},
          timeSpentMinutes: 0,
          completedSteps: 0,
        };

        set((state) => ({
          todayInterventions: [...state.todayInterventions, progress],
        }));
      },

      completeInterventionStep: (interventionId, stepId, response) => {
        set((state) => ({
          todayInterventions: state.todayInterventions.map((p) =>
            p.interventionId === interventionId
              ? {
                  ...p,
                  responses: { ...p.responses, [stepId]: response },
                  completedSteps: p.completedSteps + 1,
                }
              : p
          ),
        }));
      },

      completeIntervention: (interventionId, rating, helpfulness) => {
        set((state) => {
          const progress = state.todayInterventions.find((p) => p.interventionId === interventionId);
          if (!progress) return state;

          const completedProgress = {
            ...progress,
            status: 'completed' as const,
            completedAt: new Date(),
            rating,
            helpfulness,
          };

          return {
            todayInterventions: state.todayInterventions.map((p) =>
              p.interventionId === interventionId ? completedProgress : p
            ),
            completedInterventions: [...state.completedInterventions, interventionId],
          };
        });

        // TODO: Save to Firestore
        // await firestore().collection('interventionProgress').add(completedProgress);
      },

      skipIntervention: (interventionId) => {
        set((state) => ({
          todayInterventions: state.todayInterventions.map((p) =>
            p.interventionId === interventionId ? { ...p, status: 'skipped' as const } : p
          ),
        }));
      },

      saveDailyCheckIn: async (checkIn) => {
        try {
          // TODO: Save to Firestore
          // await firestore().collection('dailyCheckIns').doc(userId).collection('entries').doc(date).set(checkIn);
          set({ dailyCheckIn: checkIn });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      loadDailyCheckIn: async (date) => {
        try {
          // TODO: Load from Firestore
          // const doc = await firestore().collection('dailyCheckIns').doc(userId).collection('entries').doc(dateString).get();
          // if (doc.exists) return doc.data();
          return null;
        } catch (error: any) {
          set({ error: error.message });
          return null;
        }
      },

      getRecommendedInterventions: (riskLevel, concerns) => {
        const { interventions } = get();
        return interventions
          .filter((i) => {
            const matchesConcern = concerns.length === 0 || concerns.some((c) => i.addictionTypes.includes(c));
            const matchesRisk = true; // Could add difficulty filtering based on risk level
            return matchesConcern && matchesRisk;
          })
          .sort((a, b) => {
            if (a.isEmergency && !b.isEmergency) return -1;
            if (!a.isEmergency && b.isEmergency) return 1;
            return a.difficulty - b.difficulty;
          })
          .slice(0, 5);
      },

      clearInterventions: () => {
        set({ interventions: [], todayInterventions: [], completedInterventions: [], dailyCheckIn: null });
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'intervention-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        completedInterventions: state.completedInterventions,
        dailyCheckIn: state.dailyCheckIn,
      }),
    }
  )
);