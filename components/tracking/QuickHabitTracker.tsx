'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, X } from 'lucide-react';
import { LocalStorage } from '@/lib/storage/localStorage';
import { generateId } from '@/lib/utils';
import type { Habit, HabitLog } from '@/types';

export function QuickHabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [todayLogs, setTodayLogs] = useState<Set<string>>(new Set());
  const [showAdd, setShowAdd] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = () => {
    const loadedHabits = LocalStorage.getHabits();
    setHabits(loadedHabits);

    // Check what's completed today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const logs = LocalStorage.getHabitLogs(undefined, today);
    const completedIds = new Set(logs.filter(log => log.completed).map(log => log.habitId));
    setTodayLogs(completedIds);
  };

  const toggleHabit = (habitId: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingLogs = LocalStorage.getHabitLogs(habitId, today);
    const todayLog = existingLogs.find(log => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      return logDate.getTime() === today.getTime();
    });

    if (todayLog) {
      // Toggle completion
      const logs = LocalStorage.getHabitLogs();
      const updatedLogs = logs.map(log =>
        log.id === todayLog.id ? { ...log, completed: !log.completed } : log
      );
      // Note: We'd need to update the storage method to handle this
      // For now, we'll just reload
      loadHabits();
    } else {
      // Create new log
      const log: HabitLog = {
        id: generateId(),
        habitId,
        userId: 'user',
        date: today,
        completed: true,
      };
      LocalStorage.addHabitLog(log);
      loadHabits();
    }
  };

  const handleAddHabit = () => {
    if (!newHabitName.trim()) return;

    const habit: Habit = {
      id: generateId(),
      userId: 'user',
      name: newHabitName,
      category: 'general',
      frequency: 'daily',
      streak: 0,
      longestStreak: 0,
      totalCompletions: 0,
      isKeystone: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    LocalStorage.addHabit(habit);
    setNewHabitName('');
    setShowAdd(false);
    loadHabits();
  };

  const completedCount = todayLogs.size;
  const totalCount = habits.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="glass rounded-2xl p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold mb-1">Today's Habits</h2>
          <p className="text-sm text-gray-400">
            {completedCount} of {totalCount} completed
          </p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>
      </div>

      {/* Add Habit Form */}
      {showAdd && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-4 p-3 rounded-lg bg-white/5 border border-white/10"
        >
          <input
            type="text"
            placeholder="Habit name (e.g., Morning meditation)"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 mb-2"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleAddHabit}
              className="flex-1 px-3 py-1.5 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors text-sm"
            >
              Add
            </button>
            <button
              onClick={() => {
                setShowAdd(false);
                setNewHabitName('');
              }}
              className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Habits List */}
      <div className="space-y-2">
        {habits.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            No habits yet. Add your first habit to get started!
          </div>
        ) : (
          habits.map((habit) => {
            const isCompleted = todayLogs.has(habit.id);
            return (
              <motion.button
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`w-full p-3 rounded-lg border transition-all ${
                  isCompleted
                    ? 'border-green-500/50 bg-green-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                        isCompleted
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-400'
                      }`}
                    >
                      {isCompleted && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <span className={isCompleted ? 'text-gray-400 line-through' : ''}>
                      {habit.name}
                    </span>
                  </div>
                  {habit.streak > 0 && (
                    <span className="text-xs text-orange-400 font-semibold">
                      🔥 {habit.streak}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })
        )}
      </div>
    </div>
  );
}

