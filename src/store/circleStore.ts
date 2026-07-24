import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PeerCircle, CircleMembership, CirclePost, CircleRole, AddictionType } from '@/types';

interface CircleState {
  allCircles: PeerCircle[];
  userCircles: PeerCircle[];
  currentCircle: PeerCircle | null;
  circlePosts: CirclePost[];
  userMemberships: CircleMembership[];
  isLoading: boolean;
  error: string | null;

  loadAllCircles: (filters?: { type?: string; addictionFocus?: AddictionType[] }) => Promise<void>;
  loadUserCircles: () => Promise<void>;
  loadCircleDetails: (circleId: string) => Promise<void>;
  loadCirclePosts: (circleId: string, page?: number) => Promise<void>;
  createCircle: (circle: Omit<PeerCircle, 'id' | 'createdAt' | 'updatedAt' | 'currentMembers'>) => Promise<PeerCircle>;
  joinCircle: (circleId: string) => Promise<void>;
  leaveCircle: (circleId: string) => Promise<void>;
  createPost: (circleId: string, content: string, type: CirclePost['type']) => Promise<void>;
  reactToPost: (postId: string, reactionType: string) => void;
  reportPost: (postId: string) => Promise<void>;
  clearCircles: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useCircleStore = create<CircleState>()(
  persist(
    (set, get) => ({
      allCircles: [],
      userCircles: [],
      currentCircle: null,
      circlePosts: [],
      userMemberships: [],
      isLoading: false,
      error: null,

      loadAllCircles: async (filters) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Load from Firebase Firestore with filters
          // let query = firestore().collection('circles').where('type', '!=', 'crisis');
          // if (filters?.addictionFocus?.length) {
          //   query = query.where('addictionFocus', 'array-contains-any', filters.addictionFocus);
          // }
          // const snapshot = await query.limit(50).get();
          // set({ allCircles: snapshot.docs.map(doc => doc.data()) });
          set({ isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },

      loadUserCircles: async () => {
        try {
          // TODO: Load user's circles from Firestore
          // const membershipsSnapshot = await firestore()
          //   .collection('circleMemberships')
          //   .where('userId', '==', userId)
          //   .get();
          // const circleIds = membershipsSnapshot.docs.map(doc => doc.data().circleId);
          // const circlesSnapshot = await firestore()
          //   .collection('circles')
          //   .where('__name__', 'in', circleIds)
          //   .get();
          // set({ userCircles: circlesSnapshot.docs.map(doc => doc.data()) });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      loadCircleDetails: async (circleId) => {
        try {
          // TODO: Load from Firestore
          // const doc = await firestore().collection('circles').doc(circleId).get();
          // if (doc.exists) set({ currentCircle: doc.data() });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      loadCirclePosts: async (circleId, page = 1) => {
        try {
          // TODO: Load posts with pagination
          // const snapshot = await firestore()
          //   .collection('circles')
          //   .doc(circleId)
          //   .collection('posts')
          //   .orderBy('createdAt', 'desc')
          //   .limit(20)
          //   .get();
          // const posts = snapshot.docs.map(doc => doc.data());
          // if (page === 1) set({ circlePosts: posts });
          // else set({ circlePosts: [...get().circlePosts, ...posts] });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      createCircle: async (circleData) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Create in Firestore
          // const docRef = await firestore().collection('circles').add({
          //   ...circleData,
          //   currentMembers: 1,
          //   moderatorIds: [userId],
          //   createdAt: new Date(),
          //   updatedAt: new Date(),
          // });
          // const newCircle: PeerCircle = { ...circleData, id: docRef.id, currentMembers: 1, moderatorIds: [userId], createdAt: new Date(), updatedAt: new Date() };
          // await firestore().collection('circleMemberships').add({ userId, circleId: docRef.id, role: 'moderator', joinedAt: new Date() });
          // set({ allCircles: [newCircle, ...get().allCircles], userCircles: [newCircle, ...get().userCircles] });
          // return newCircle;
          const newCircle: PeerCircle = {
            ...circleData,
            id: 'temp-' + Date.now(),
            currentMembers: 1,
            moderatorIds: ['current-user'],
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          set({
            allCircles: [newCircle, ...get().allCircles],
            userCircles: [newCircle, ...get().userCircles],
            isLoading: false,
          });
          return newCircle;
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      joinCircle: async (circleId) => {
        try {
          // TODO: Add membership in Firestore
          // await firestore().collection('circleMemberships').add({ userId, circleId, role: 'member', joinedAt: new Date() });
          // Update local state
          const circle = get().allCircles.find((c) => c.id === circleId);
          if (circle) {
            set({
              allCircles: get().allCircles.map((c) =>
                c.id === circleId ? { ...c, currentMembers: c.currentMembers + 1 } : c
              ),
              userCircles: [...get().userCircles, { ...circle, currentMembers: circle.currentMembers + 1 }],
            });
          }
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      leaveCircle: async (circleId) => {
        try {
          // TODO: Remove membership in Firestore
          set({
            userCircles: get().userCircles.filter((c) => c.id !== circleId),
            allCircles: get().allCircles.map((c) =>
              c.id === circleId ? { ...c, currentMembers: Math.max(0, c.currentMembers - 1) } : c
            ),
          });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      createPost: async (circleId, content, type) => {
        try {
          // TODO: Create post in Firestore
          // const post: CirclePost = { ... };
          // await firestore().collection('circles').doc(circleId).collection('posts').add(post);
          // set({ circlePosts: [post, ...get().circlePosts] });
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      reactToPost: (postId, reactionType) => {
        set({
          circlePosts: get().circlePosts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  reactions: {
                    ...post.reactions,
                    [reactionType]: (post.reactions[reactionType] || 0) + 1,
                  },
                }
              : post
          ),
        });
      },

      reportPost: async (postId) => {
        try {
          // TODO: Report post in Firestore
        } catch (error: any) {
          set({ error: error.message });
        }
      },

      clearCircles: () => {
        set({ allCircles: [], userCircles: [], currentCircle: null, circlePosts: [], userMemberships: [] });
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'circle-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        userCircles: state.userCircles,
        userMemberships: state.userMemberships,
      }),
    }
  )
);