'use client';

import { useEffect, useState } from 'react';
import { Navigation } from '@/components/dashboard/Navigation';
import { HeroSection } from '@/components/dashboard/HeroSection';
import { QuickMoodTracker } from '@/components/tracking/QuickMoodTracker';
import { QuickHabitTracker } from '@/components/tracking/QuickHabitTracker';
import { LocalStorage } from '@/lib/storage/localStorage';
import { generateId } from '@/lib/utils';
import type { User } from '@/types';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Initialize user if not exists
    let loadedUser = LocalStorage.getUser();
    if (!loadedUser) {
      loadedUser = {
        id: generateId(),
        email: 'user@example.com',
        name: 'Guest User',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      LocalStorage.setUser(loadedUser);
    }
    setUser(loadedUser);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="mb-8">
            <HeroSection />
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <QuickMoodTracker />
            <QuickHabitTracker />
          </div>

          {/* Recent Activity / Insights Preview */}
          <div className="glass rounded-2xl p-6 border border-white/10">
            <h2 className="text-2xl font-semibold mb-4">Welcome to Your Self-Actualization Journey</h2>
            <p className="text-gray-400 mb-6">
              This platform helps you discover who you are, track your growth, and become your best self.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <h3 className="font-semibold mb-2">🎯 Identity Dashboard</h3>
                <p className="text-sm text-gray-400">
                  Explore your core values, personality traits, and identity evolution.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <h3 className="font-semibold mb-2">⚖️ Life Wheel</h3>
                <p className="text-sm text-gray-400">
                  Assess balance across all areas of your life and identify growth opportunities.
                </p>
              </div>
              
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <h3 className="font-semibold mb-2">🤖 AI Coach</h3>
                <p className="text-sm text-gray-400">
                  Get personalized insights and coaching based on your data and patterns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
