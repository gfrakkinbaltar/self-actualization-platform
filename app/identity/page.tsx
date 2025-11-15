'use client';

import { Navigation } from '@/components/dashboard/Navigation';
import { IdentityDashboard } from '@/components/identity/IdentityDashboard';

export default function IdentityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <IdentityDashboard />
        </div>
      </main>
    </div>
  );
}

