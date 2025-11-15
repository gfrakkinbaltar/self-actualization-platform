'use client';

import { Navigation } from '@/components/dashboard/Navigation';
import { QuickHabitTracker } from '@/components/tracking/QuickHabitTracker';

export default function HabitsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Habits</h1>
              <p className="text-gray-400">
                Build lasting habits that support your growth.
              </p>
            </div>
            <QuickHabitTracker />
          </div>
        </div>
      </main>
    </div>
  );
}

