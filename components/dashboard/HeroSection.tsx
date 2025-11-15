'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Target } from 'lucide-react';
import { getGreeting } from '@/lib/utils';
import { LocalStorage } from '@/lib/storage/localStorage';

export function HeroSection() {
  const [userName, setUserName] = useState('there');
  const [stats, setStats] = useState({
    streak: 0,
    activeGoals: 0,
    completedHabits: 0,
  });

  useEffect(() => {
    const user = LocalStorage.getUser();
    if (user) {
      setUserName(user.name.split(' ')[0] || 'there');
    }

    // Calculate stats
    const goals = LocalStorage.getGoals().filter(g => g.status === 'in-progress');
    const habits = LocalStorage.getHabits();
    const habitLogs = LocalStorage.getHabitLogs();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayLogs = habitLogs.filter(log => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      return logDate.getTime() === today.getTime() && log.completed;
    });

    // Calculate streak (days with at least one habit completed)
    const completedDates = new Set(
      habitLogs
        .filter(log => log.completed)
        .map(log => new Date(log.date).toDateString())
    );
    let streak = 0;
    let checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);
    while (completedDates.has(checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    setStats({
      streak,
      activeGoals: goals.length,
      completedHabits: todayLogs.length,
    });
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl glass p-8 md:p-12">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
      
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {getGreeting()}, {userName} ✨
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Transform data into self-knowledge. Transform self-knowledge into growth.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="glass rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.streak}</p>
                <p className="text-sm text-gray-400">Day Streak</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.activeGoals}</p>
                <p className="text-sm text-gray-400">Active Goals</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-6 border border-white/10">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.completedHabits}</p>
                <p className="text-sm text-gray-400">Habits Today</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

