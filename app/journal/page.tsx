'use client';

import { Navigation } from '@/components/dashboard/Navigation';

export default function JournalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Journal</h1>
              <p className="text-gray-400">
                Reflect on your journey and capture your thoughts.
              </p>
            </div>
            <div className="glass rounded-2xl p-12 border border-white/10 text-center">
              <p className="text-gray-400">Journaling features coming soon...</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

