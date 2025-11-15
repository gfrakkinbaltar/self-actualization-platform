// Core type definitions for the Self-Actualization Platform

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CoreValue {
  id: string;
  name: string;
  description?: string;
  priority: number; // 1-10, higher = more important
  alignment: number; // 0-100, how well actions align with this value
  createdAt: Date;
  updatedAt: Date;
}

export interface IdentityTrait {
  id: string;
  name: string;
  category: 'personality' | 'strength' | 'growth-area' | 'skill' | 'character';
  importance: number; // 0-100
  brightness: number; // 0-100, alignment with actions
  x?: number; // For 3D visualization
  y?: number;
  z?: number;
}

export interface LifeArea {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  currentRating: number; // 0-10
  goalRating?: number; // 0-10
  color: string;
  lastUpdated: Date;
}

export interface LifeWheel {
  id: string;
  userId: string;
  areas: LifeArea[];
  createdAt: Date;
  updatedAt: Date;
}

export interface MoodEntry {
  id: string;
  userId: string;
  timestamp: Date;
  mood: number; // 1-10
  energy: {
    physical: number;
    mental: number;
    emotional: number;
    spiritual: number;
  };
  emotions: string[]; // Specific emotions
  stress: {
    level: number; // 0-10
    type?: 'work' | 'relationship' | 'health' | 'financial' | 'other';
  };
  gratitude?: string[];
  notes?: string;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description?: string;
  category: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  streak: number;
  longestStreak: number;
  totalCompletions: number;
  isKeystone: boolean;
  linkedHabits?: string[]; // Habit stacking
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitLog {
  id: string;
  habitId: string;
  userId: string;
  date: Date;
  completed: boolean;
  notes?: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: string;
  type: 'vision' | 'annual' | 'quarterly' | 'monthly' | 'weekly' | 'daily';
  parentGoalId?: string; // For hierarchy
  targetDate?: Date;
  progress: number; // 0-100
  status: 'not-started' | 'in-progress' | 'completed' | 'paused' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeEntry {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // minutes
  activity: string;
  category: string;
  lifeArea?: string;
  energyDrain: number; // -5 to +5, negative = draining, positive = energizing
  notes?: string;
}

export interface Relationship {
  id: string;
  userId: string;
  name: string;
  relationshipType: 'family' | 'friend' | 'partner' | 'colleague' | 'other';
  closeness: number; // 1-10
  lastInteraction: Date;
  interactionFrequency: number; // interactions per month
  quality: number; // 1-10
  isEnergizing: boolean;
  notes?: string;
}

export interface Ikigai {
  id: string;
  userId: string;
  whatYouLove: string[];
  whatYoureGoodAt: string[];
  whatWorldNeeds: string[];
  whatYouCanBePaidFor: string[];
  ikigaiZone: string[]; // Items in the center (all four circles)
  purposeScore: number; // 0-100
  updatedAt: Date;
}

export interface AIInsight {
  id: string;
  userId: string;
  type: 'correlation' | 'pattern' | 'prediction' | 'anomaly' | 'recommendation';
  title: string;
  description: string;
  confidence: number; // 0-100
  dataPoints: string[];
  actionable: boolean;
  actionItems?: string[];
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  userId: string;
  date: Date;
  type: 'morning' | 'evening' | 'weekly' | 'monthly' | 'quarterly' | 'freeform';
  content: string;
  sentiment?: number; // -1 to 1
  themes?: string[];
  tags?: string[];
  linkedData?: {
    moodId?: string;
    habitIds?: string[];
    goalIds?: string[];
  };
}

export interface VisualizationConfig {
  type: 'life-landscape' | 'identity-constellation' | 'mood-river' | 'time-spiral' | 'wheel' | 'chart';
  data: any;
  settings?: Record<string, any>;
}

