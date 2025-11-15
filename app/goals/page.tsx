'use client';

import { Navigation } from '@/components/dashboard/Navigation';

export default function GoalsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Goals & Vision</h1>
              <p className="text-gray-400">
                Set and track your goals across different time horizons.
              </p>
            </div>
            <div className="glass rounded-2xl p-12 border border-white/10 text-center">
              <p className="text-gray-400">Goals management coming soon...</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

