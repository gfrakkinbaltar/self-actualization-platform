// Local storage utilities for data persistence
// This will be replaced with PostgreSQL in production

import type {
  User,
  CoreValue,
  IdentityTrait,
  LifeWheel,
  MoodEntry,
  Habit,
  HabitLog,
  Goal,
  TimeEntry,
  Relationship,
  Ikigai,
  AIInsight,
  JournalEntry,
} from '@/types';

const STORAGE_KEYS = {
  USER: 'sap_user',
  VALUES: 'sap_values',
  IDENTITY: 'sap_identity',
  LIFE_WHEEL: 'sap_life_wheel',
  MOODS: 'sap_moods',
  HABITS: 'sap_habits',
  HABIT_LOGS: 'sap_habit_logs',
  GOALS: 'sap_goals',
  TIME_ENTRIES: 'sap_time_entries',
  RELATIONSHIPS: 'sap_relationships',
  IKIGAI: 'sap_ikigai',
  INSIGHTS: 'sap_insights',
  JOURNALS: 'sap_journals',
} as const;

export class LocalStorage {
  private static getItem<T>(key: string): T | null {
    if (typeof window === 'undefined') return null;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }

  private static setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  // User
  static getUser(): User | null {
    return this.getItem<User>(STORAGE_KEYS.USER);
  }

  static setUser(user: User): void {
    this.setItem(STORAGE_KEYS.USER, user);
  }

  // Core Values
  static getValues(): CoreValue[] {
    return this.getItem<CoreValue[]>(STORAGE_KEYS.VALUES) || [];
  }

  static setValues(values: CoreValue[]): void {
    this.setItem(STORAGE_KEYS.VALUES, values);
  }

  static addValue(value: CoreValue): void {
    const values = this.getValues();
    values.push(value);
    this.setValues(values);
  }

  static updateValue(id: string, updates: Partial<CoreValue>): void {
    const values = this.getValues();
    const index = values.findIndex(v => v.id === id);
    if (index !== -1) {
      values[index] = { ...values[index], ...updates, updatedAt: new Date() };
      this.setValues(values);
    }
  }

  static deleteValue(id: string): void {
    const values = this.getValues().filter(v => v.id !== id);
    this.setValues(values);
  }

  // Identity Traits
  static getIdentityTraits(): IdentityTrait[] {
    return this.getItem<IdentityTrait[]>(STORAGE_KEYS.IDENTITY) || [];
  }

  static setIdentityTraits(traits: IdentityTrait[]): void {
    this.setItem(STORAGE_KEYS.IDENTITY, traits);
  }

  // Life Wheel
  static getLifeWheel(): LifeWheel | null {
    return this.getItem<LifeWheel>(STORAGE_KEYS.LIFE_WHEEL);
  }

  static setLifeWheel(wheel: LifeWheel): void {
    this.setItem(STORAGE_KEYS.LIFE_WHEEL, wheel);
  }

  // Mood Entries
  static getMoodEntries(startDate?: Date, endDate?: Date): MoodEntry[] {
    const entries = this.getItem<MoodEntry[]>(STORAGE_KEYS.MOODS) || [];
    if (!startDate && !endDate) return entries;
    return entries.filter(entry => {
      const date = new Date(entry.timestamp);
      if (startDate && date < startDate) return false;
      if (endDate && date > endDate) return false;
      return true;
    });
  }

  static addMoodEntry(entry: MoodEntry): void {
    const entries = this.getMoodEntries();
    entries.push(entry);
    this.setItem(STORAGE_KEYS.MOODS, entries);
  }

  // Habits
  static getHabits(): Habit[] {
    return this.getItem<Habit[]>(STORAGE_KEYS.HABITS) || [];
  }

  static addHabit(habit: Habit): void {
    const habits = this.getHabits();
    habits.push(habit);
    this.setItem(STORAGE_KEYS.HABITS, habits);
  }

  static updateHabit(id: string, updates: Partial<Habit>): void {
    const habits = this.getHabits();
    const index = habits.findIndex(h => h.id === id);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updates, updatedAt: new Date() };
      this.setItem(STORAGE_KEYS.HABITS, habits);
    }
  }

  // Habit Logs
  static getHabitLogs(habitId?: string, startDate?: Date, endDate?: Date): HabitLog[] {
    const logs = this.getItem<HabitLog[]>(STORAGE_KEYS.HABIT_LOGS) || [];
    return logs.filter(log => {
      if (habitId && log.habitId !== habitId) return false;
      const date = new Date(log.date);
      if (startDate && date < startDate) return false;
      if (endDate && date > endDate) return false;
      return true;
    });
  }

  static addHabitLog(log: HabitLog): void {
    const logs = this.getItem<HabitLog[]>(STORAGE_KEYS.HABIT_LOGS) || [];
    logs.push(log);
    this.setItem(STORAGE_KEYS.HABIT_LOGS, logs);
    
    // Update habit streak
    const habit = this.getHabits().find(h => h.id === log.habitId);
    if (habit && log.completed) {
      const recentLogs = this.getHabitLogs(log.habitId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      let streak = 0;
      let currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);
      
      for (const recentLog of recentLogs) {
        const logDate = new Date(recentLog.date);
        logDate.setHours(0, 0, 0, 0);
        const daysDiff = Math.floor((currentDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === streak && recentLog.completed) {
          streak++;
          currentDate = logDate;
        } else {
          break;
        }
      }
      
      this.updateHabit(log.habitId, {
        streak,
        longestStreak: Math.max(habit.longestStreak, streak),
        totalCompletions: habit.totalCompletions + 1,
      });
    }
  }

  // Goals
  static getGoals(): Goal[] {
    return this.getItem<Goal[]>(STORAGE_KEYS.GOALS) || [];
  }

  static addGoal(goal: Goal): void {
    const goals = this.getGoals();
    goals.push(goal);
    this.setItem(STORAGE_KEYS.GOALS, goals);
  }

  static updateGoal(id: string, updates: Partial<Goal>): void {
    const goals = this.getGoals();
    const index = goals.findIndex(g => g.id === id);
    if (index !== -1) {
      goals[index] = { ...goals[index], ...updates, updatedAt: new Date() };
      this.setItem(STORAGE_KEYS.GOALS, goals);
    }
  }

  // Time Entries
  static getTimeEntries(startDate?: Date, endDate?: Date): TimeEntry[] {
    const entries = this.getItem<TimeEntry[]>(STORAGE_KEYS.TIME_ENTRIES) || [];
    if (!startDate && !endDate) return entries;
    return entries.filter(entry => {
      const date = new Date(entry.startTime);
      if (startDate && date < startDate) return false;
      if (endDate && date > endDate) return false;
      return true;
    });
  }

  static addTimeEntry(entry: TimeEntry): void {
    const entries = this.getTimeEntries();
    entries.push(entry);
    this.setItem(STORAGE_KEYS.TIME_ENTRIES, entries);
  }

  // Relationships
  static getRelationships(): Relationship[] {
    return this.getItem<Relationship[]>(STORAGE_KEYS.RELATIONSHIPS) || [];
  }

  static addRelationship(relationship: Relationship): void {
    const relationships = this.getRelationships();
    relationships.push(relationship);
    this.setItem(STORAGE_KEYS.RELATIONSHIPS, relationships);
  }

  static updateRelationship(id: string, updates: Partial<Relationship>): void {
    const relationships = this.getRelationships();
    const index = relationships.findIndex(r => r.id === id);
    if (index !== -1) {
      relationships[index] = { ...relationships[index], ...updates };
      this.setItem(STORAGE_KEYS.RELATIONSHIPS, relationships);
    }
  }

  // Ikigai
  static getIkigai(): Ikigai | null {
    return this.getItem<Ikigai>(STORAGE_KEYS.IKIGAI);
  }

  static setIkigai(ikigai: Ikigai): void {
    this.setItem(STORAGE_KEYS.IKIGAI, ikigai);
  }

  // AI Insights
  static getInsights(): AIInsight[] {
    return this.getItem<AIInsight[]>(STORAGE_KEYS.INSIGHTS) || [];
  }

  static addInsight(insight: AIInsight): void {
    const insights = this.getInsights();
    insights.push(insight);
    this.setItem(STORAGE_KEYS.INSIGHTS, insights);
  }

  // Journal Entries
  static getJournalEntries(startDate?: Date, endDate?: Date): JournalEntry[] {
    const entries = this.getItem<JournalEntry[]>(STORAGE_KEYS.JOURNALS) || [];
    if (!startDate && !endDate) return entries;
    return entries.filter(entry => {
      const date = new Date(entry.date);
      if (startDate && date < startDate) return false;
      if (endDate && date > endDate) return false;
      return true;
    });
  }

  static addJournalEntry(entry: JournalEntry): void {
    const entries = this.getJournalEntries();
    entries.push(entry);
    this.setItem(STORAGE_KEYS.JOURNALS, entries);
  }

  // Clear all data (for testing/reset)
  static clearAll(): void {
    if (typeof window === 'undefined') return;
    Object.values(STORAGE_KEYS).forEach(key => {
      window.localStorage.removeItem(key);
    });
  }
}

