// ZİHİN KORUYUCU - Core Type Definitions
// All types are strictly typed for type safety across the application

export type Language = 'tr' | 'en';
export type ThemeMode = 'light' | 'dark' | 'system';
export type UserRole = 'student' | 'graduate' | 'advisor' | 'admin';
export type EducationLevel = 'high_school' | 'associate' | 'bachelor' | 'master' | 'phd';
export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';
export type AddictionType =
  | 'substance'
  | 'digital_gaming'
  | 'digital_social_media'
  | 'gambling'
  | 'alcohol'
  | 'tobacco'
  | 'other';
export type InterventionType =
  | 'cbt'
  | 'mindfulness'
  | 'motivational'
  | 'psychoeducation'
  | 'behavioral'
  | 'crisis';
export type CircleRole = 'member' | 'moderator' | 'supporter';
export type CircleType = 'open' | 'moderated' | 'closed' | 'crisis';
export type ConsentStatus = 'pending' | 'granted' | 'revoked' | 'expired';
export type DataCategory =
  | 'risk_assessment'
  | 'intervention_progress'
  | 'circle_activity'
  | 'referral_data'
  | 'usage_analytics';

/** Auth state for authentication */
export interface AuthState {
  isAuthenticated: boolean;
  isAnonymous: boolean;
  userId: string | null;
  idToken: string | null;
  refreshTokenValue: string | null;
  expiresAt: number | null;
}

/** User profile stored in Firestore (anonymized, KVKK compliant) */
export interface UserProfile {
  uid: string;
  anonymousId: string;
  createdAt: Date;
  updatedAt: Date;
  language: Language;
  themeMode: ThemeMode;
  educationLevel?: EducationLevel;
  ageRange?: '14-17' | '18-24' | '25-30';
  primaryConcerns: AddictionType[];
  onboardingCompleted: boolean;
  consentGiven: boolean;
  consentDate?: Date;
  kvkkAccepted: boolean;
  notificationSettings: NotificationSettings;
  streakDays: number;
  lastActiveDate: Date;
  totalInterventionsCompleted: number;
  riskProfile?: RiskProfile;
  referralCount: number;
  badgeIds: string[];
}

/** Notification preferences */
export interface NotificationSettings {
  dailyCheckIn: boolean;
  interventionReminders: boolean;
  circleActivity: boolean;
  riskAlerts: boolean;
  weeklyReport: boolean;
  quietHoursStart: string; // HH:mm format
  quietHoursEnd: string; // HH:mm format
}

/** Risk assessment profile */
export interface RiskProfile {
  currentLevel: RiskLevel;
  score: number; // 0-100
  factors: RiskFactor[];
  lastAssessment: Date;
  trend: 'improving' | 'stable' | 'worsening';
  subtypeScores: Record<AddictionType, number>;
  assessmentHistory: RiskAssessmentSnapshot[];
}

/** Individual risk factor */
export interface RiskFactor {
  id: string;
  type: 'behavioral' | 'psychological' | 'social' | 'environmental';
  name: string;
  description: string;
  weight: number; // 0-1
  value: number; // 0-1
  evidence: string[];
  source: 'self_report' | 'passive_sensing' | 'intervention_outcome' | 'clinical';
}

/** Historical risk snapshot */
export interface RiskAssessmentSnapshot {
  date: Date;
  level: RiskLevel;
  score: number;
  factors: RiskFactor[];
}

/** ML Model prediction output */
export interface MLPrediction {
  riskScore: number; // 0-1
  riskLevel: RiskLevel;
  subtypeScores: Record<AddictionType, number>;
  confidence: number; // 0-1
  topRiskFactors: string[];
  recommendedInterventions: string[];
  modelVersion: string;
  inferenceTimeMs: number;
}

/** CBT/Micro-intervention card */
export interface Intervention {
  id: string;
  type: InterventionType;
  addictionTypes: AddictionType[];
  title: string;
  description: string;
  content: InterventionContent;
  durationMinutes: number;
  difficulty: 1 | 2 | 3;
  tags: string[];
  isEmergency: boolean;
  prerequisiteIds?: string[];
  unlockLevel?: number;
  metadata: InterventionMetadata;
}

/** Intervention content structure */
export interface InterventionContent {
  steps: InterventionStep[];
  media?: MediaAsset[];
  worksheets?: Worksheet[];
  audioGuide?: AudioGuide;
}

/** Single step in an intervention */
export interface InterventionStep {
  order: number;
  type: 'instruction' | 'question' | 'reflection' | 'action' | 'breathing' | 'visualization';
  title: string;
  content: string;
  placeholder?: string;
  validation?: ValidationRule;
  branching?: BranchingLogic;
}

/** Media assets for interventions */
export interface MediaAsset {
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  altText: string;
  durationSeconds?: number;
}

/** Printable worksheet */
export interface Worksheet {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
  fields: WorksheetField[];
}

/** Worksheet field definition */
export interface WorksheetField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'scale' | 'checkbox' | 'date';
  required: boolean;
  options?: string[];
  min?: number;
  max?: number;
}

/** Audio guide for interventions */
export interface AudioGuide {
  url: string;
  durationSeconds: number;
  transcript: string;
  language: Language;
}

/** Validation rules for user input */
export interface ValidationRule {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  customMessage?: string;
}

/** Branching logic for adaptive interventions */
export interface BranchingLogic {
  condition: 'answer_equals' | 'answer_contains' | 'scale_above' | 'scale_below';
  value: string | number;
  nextStepId?: string;
  skipToStepId?: string;
}

/** Metadata for intervention personalization */
export interface InterventionMetadata {
  evidenceBase: string[]; // Citations
  targetEmotions: string[];
  contraindications: string[];
  culturalAdaptations: Record<Language, CulturalAdaptation>;
  version: number;
  lastReviewed: Date;
  reviewerId: string;
}

/** Cultural adaptation for Turkish context */
export interface CulturalAdaptation {
  title: string;
  examples: string[];
  metaphors: string[];
  religiousConsiderations?: string[];
  familyDynamicsNotes?: string;
}

/** User's intervention progress */
export interface InterventionProgress {
  userId: string;
  interventionId: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'skipped';
  startedAt?: Date;
  completedAt?: Date;
  responses: Record<string, string | number | boolean>;
  timeSpentMinutes: number;
  rating?: number;
  helpfulness?: 'not_helpful' | 'somewhat' | 'very_helpful' | string;
  moodBefore?: number; // 1-10
  moodAfter?: number; // 1-10
  completedSteps: number;
}

/** YEDAM (Addiction Counseling Center) */
export interface YEDAMCenter {
  id: string;
  name: string;
  province: string;
  district: string;
  address: string;
  phone: string;
  email?: string;
  website?: string;
  coordinates: GeoCoordinates;
  services: YEDAMService[];
  workingHours: WorkingHours;
  accessibility: AccessibilityInfo;
  distanceKm?: number; // Calculated at query time
}

/** YEDAM services offered */
export type YEDAMService =
  | 'individual_counseling'
  | 'group_therapy'
  | 'family_counseling'
  | 'medical_treatment'
  | 'rehabilitation_referral'
  | 'crisis_intervention'
  | 'prevention_programs'
  | 'peer_support';

/** Geographic coordinates */
export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

/** Working hours schedule */
export interface WorkingHours {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

/** Single day schedule */
export interface DaySchedule {
  isOpen: boolean;
  openTime?: string; // HH:mm
  closeTime?: string; // HH:mm
  breakStart?: string;
  breakEnd?: string;
}

/** Accessibility information */
export interface AccessibilityInfo {
  wheelchairAccessible: boolean;
  signLanguageSupport: boolean;
  homeVisitAvailable: boolean;
  onlineCounseling: boolean;
  languagesSupported: Language[];
}

/** Referral to YEDAM */
export interface YEDAMReferral {
  id: string;
  userId: string;
  centerId: string;
  status: 'pending' | 'sent' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
  scheduledDate?: Date;
  notes?: string;
  referralSummary: ReferralSummary;
}

/** Summary generated for counselor */
export interface ReferralSummary {
  riskLevel: RiskLevel;
  primaryConcerns: AddictionType[];
  keyRiskFactors: string[];
  previousInterventions: string[];
  userGoals: string[];
  preferredContactMethod: 'phone' | 'email' | 'in_person' | 'video';
  consentForDataSharing: boolean;
}

/** Peer support circle */
export interface PeerCircle {
  id: string;
  name: string;
  description: string;
  type: CircleType;
  addictionFocus: AddictionType[];
  maxMembers: number;
  currentMembers: number;
  moderatorIds: string[];
  rules: string[];
  isAnonymous: boolean;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

/** Circle membership */
export interface CircleMembership {
  userId: string;
  circleId: string;
  role: CircleRole;
  joinedAt: Date;
  lastReadAt: Date;
  notificationLevel: 'all' | 'mentions' | 'none';
}

/** Circle post/message */
export interface CirclePost {
  id: string;
  circleId: string;
  authorId: string;
  authorAnonymousName: string;
  content: string;
  type: 'text' | 'milestone' | 'question' | 'support_request' | 'resource_share';
  relatedInterventionId?: string;
  reactions: Record<string, number>;
  replyCount: number;
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
  isFlagged: boolean;
}

/** Reaction types */
export interface Reaction {
  userId: string;
  type: 'support' | 'relate' | 'hope' | 'strength' | 'gratitude';
  createdAt: Date;
}

/** Gamification: Badges */
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'intervention' | 'social' | 'learning' | 'milestone';
  criteria: BadgeCriteria;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
}

/** Badge unlock criteria */
export interface BadgeCriteria {
  type: 'streak_days' | 'interventions_completed' | 'circles_joined' | 'referrals_made' | 'risk_improvement';
  target: number;
  timeframe?: 'daily' | 'weekly' | 'monthly' | 'all_time';
}

/** User badge progress */
export interface UserBadgeProgress {
  userId: string;
  badgeId: string;
  progress: number;
  unlockedAt?: Date;
  notified: boolean;
}

/** Daily check-in */
export interface DailyCheckIn {
  id: string;
  userId: string;
  date: Date; // Date only, no time
  mood: number; // 1-10
  cravings: number; // 1-10
  sleepHours: number;
  stressLevel: number; // 1-10
  socialSupport: number; // 1-10
  completedInterventions: string[];
  notes?: string;
  createdAt: Date;
}

/** Crisis resource */
export interface CrisisResource {
  id: string;
  name: string;
  phone: string;
  description: string;
  available24h: boolean;
  languages: Language[];
  category: 'suicide' | 'addiction' | 'domestic_violence' | 'mental_health' | 'general';
  region: 'national' | 'istanbul' | 'ankara' | 'izmir' | 'other';
}

/** KVKK Consent record */
export interface KVKKConsent {
  userId: string;
  version: string;
  acceptedAt: Date;
  categories: DataCategory[];
  ipAddress: string;
  userAgent: string;
  withdrawalDate?: Date;
  withdrawalMethod?: 'app' | 'email' | 'phone';
}

/** Analytics event (anonymized) */
export interface AnalyticsEvent {
  eventId: string;
  anonymousId: string;
  eventName: string;
  timestamp: Date;
  properties: Record<string, unknown>;
  sessionId: string;
}

/** App configuration (remote config) */
export interface AppConfig {
  version: string;
  minSupportedVersion: string;
  forceUpdate: boolean;
  maintenanceMode: boolean;
  featureFlags: FeatureFlags;
  interventionLibraryVersion: string;
  yedamDataVersion: string;
  crisisResourcesVersion: string;
}

/** Feature flags */
export interface FeatureFlags {
  peerCircles: boolean;
  yedamReferral: boolean;
  passiveSensing: boolean;
  aiRiskPrediction: boolean;
  offlineMode: boolean;
  analytics: boolean;
  crashReporting: boolean;
}

/** Passive sensing data (on-device only) */
export interface PassiveSensingData {
  userId: string;
  timestamp: Date;
  typingPatterns?: TypingPattern;
  sleepData?: SleepData;
  usageData?: UsageData;
  locationData?: LocationData;
}

/** Typing pattern analysis */
export interface TypingPattern {
  averageSpeed: number; // chars per minute
  errorRate: number;
  pauseFrequency: number;
  rhythmVariability: number;
  sessionDuration: number; // minutes
}

/** Sleep data */
export interface SleepData {
  bedtime: string; // HH:mm
  wakeTime: string; // HH:mm
  totalHours: number;
  quality: 1 | 2 | 3 | 4 | 5;
  interruptions: number;
}

/** App usage data */
export interface UsageData {
  screenTimeMinutes: number;
  unlockCount: number;
  socialMediaMinutes: number;
  gamingMinutes: number;
  mostUsedApps: string[];
}

/** Location data (coarse) */
export interface LocationData {
  region: string; // City/district level only
  isHome: boolean;
  isWorkSchool: boolean;
  timeAtLocation: number; // minutes
}

/** Sync status for offline-first architecture */
export interface SyncStatus {
  lastSync: Date;
  pendingWrites: number;
  pendingReads: number;
  isOnline: boolean;
  conflictCount: number;
}

/** API Response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  timestamp: Date;
}

/** API Error */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  retryable: boolean;
}

/** Pagination */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

/** Search/Filters */
export interface YEDAMSearchFilters {
  province?: string;
  district?: string;
  services?: YEDAMService[];
  maxDistanceKm?: number;
  onlineOnly?: boolean;
  accessibleOnly?: boolean;
  language?: Language;
}

/** Notification payload */
export interface NotificationPayload {
  id: string;
  type: 'daily_checkin' | 'intervention_reminder' | 'circle_activity' | 'risk_alert' | 'weekly_report' | 'badge_earned' | 'referral_update';
  title: string;
  body: string;
  data?: Record<string, unknown>;
  priority: 'low' | 'normal' | 'high';
  scheduledFor?: Date;
  actionUrl?: string;
}

/** Deep link */
export interface DeepLink {
  path: string;
  params: Record<string, string>;
  requiresAuth: boolean;
}

export type DeepLinkPath =
  | '/'
  | '/onboarding'
  | '/home'
  | '/risk'
  | '/interventions'
  | '/interventions/:id'
  | '/yedam'
  | '/yedam/:id'
  | '/circles'
  | '/circles/:id'
  | '/profile'
  | '/settings'
  | '/crisis';

/** Form validation schemas (using Zod) */
import { z } from 'zod';

export const userProfileSchema = z.object({
  uid: z.string().min(1),
  anonymousId: z.string().uuid(),
  language: z.enum(['tr', 'en']),
  themeMode: z.enum(['light', 'dark', 'system']),
  primaryConcerns: z.array(z.enum([
    'substance', 'digital_gaming', 'digital_social_media',
    'gambling', 'alcohol', 'tobacco', 'other'
  ])).min(1),
  onboardingCompleted: z.boolean(),
  consentGiven: z.boolean(),
  kvkkAccepted: z.boolean(),
});

export const interventionProgressSchema = z.object({
  userId: z.string(),
  interventionId: z.string(),
  status: z.enum(['not_started', 'in_progress', 'completed', 'skipped']),
  responses: z.record(z.union([z.string(), z.number(), z.boolean()])),
  timeSpentMinutes: z.number().min(0),
  rating: z.number().min(1).max(5).optional(),
});

export const dailyCheckInSchema = z.object({
  mood: z.number().min(1).max(10),
  cravings: z.number().min(1).max(10),
  sleepHours: z.number().min(0).max(24),
  stressLevel: z.number().min(1).max(10),
  socialSupport: z.number().min(1).max(10),
  notes: z.string().max(500).optional(),
});

export type UserProfileInput = z.infer<typeof userProfileSchema>;
export type InterventionProgressInput = z.infer<typeof interventionProgressSchema>;
export type DailyCheckInInput = z.infer<typeof dailyCheckInSchema>;