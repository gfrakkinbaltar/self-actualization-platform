'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/dashboard/Navigation';
import { Sparkles, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';
import { AICoach } from '@/lib/ai/coach';
import { LocalStorage } from '@/lib/storage/localStorage';
import type { AIInsight } from '@/types';

export default function InsightsPage() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = () => {
    const loadedInsights = LocalStorage.getInsights();
    setInsights(loadedInsights.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ));
  };

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    try {
      const moods = LocalStorage.getMoodEntries();
      const habits = LocalStorage.getHabits();
      const goals = LocalStorage.getGoals();
      const journals = LocalStorage.getJournalEntries();

      const newInsights = await AICoach.getInsights({
        moods: moods.slice(-30),
        habits,
        goals,
        journals: journals.slice(-10),
      });

      newInsights.forEach(insight => {
        LocalStorage.addInsight(insight);
      });

      loadInsights();
    } catch (error) {
      console.error('Error generating insights:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'correlation':
        return TrendingUp;
      case 'pattern':
        return Sparkles;
      case 'anomaly':
        return AlertCircle;
      case 'recommendation':
        return Lightbulb;
      default:
        return Sparkles;
    }
  };

  const getInsightColor = (type: AIInsight['type']) => {
    switch (type) {
      case 'correlation':
        return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case 'pattern':
        return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
      case 'anomaly':
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'recommendation':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">AI Insights</h1>
                <p className="text-gray-400">
                  Discover patterns, correlations, and recommendations based on your data.
                </p>
              </div>
              <button
                onClick={handleGenerateInsights}
                disabled={isLoading}
                className="px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>{isLoading ? 'Generating...' : 'Generate Insights'}</span>
              </button>
            </div>

            {insights.length === 0 ? (
              <div className="glass rounded-2xl p-12 border border-white/10 text-center">
                <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <p className="text-gray-400 mb-4">
                  No insights yet. Generate insights to discover patterns in your data.
                </p>
                <button
                  onClick={handleGenerateInsights}
                  disabled={isLoading}
                  className="px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 transition-colors"
                >
                  Generate Insights
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insights.map((insight) => {
                  const Icon = getInsightIcon(insight.type);
                  return (
                    <div
                      key={insight.id}
                      className={`glass rounded-2xl p-6 border ${getInsightColor(insight.type)}`}
                    >
                      <div className="flex items-start space-x-3 mb-4">
                        <div className={`p-2 rounded-lg ${getInsightColor(insight.type)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-lg">{insight.title}</h3>
                            <span className="text-xs px-2 py-1 rounded bg-white/10">
                              {insight.confidence}% confidence
                            </span>
                          </div>
                          <p className="text-sm text-gray-300 mb-4">{insight.description}</p>
                          {insight.actionable && insight.actionItems && insight.actionItems.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/10">
                              <p className="text-xs font-semibold text-gray-400 mb-2">Action Items:</p>
                              <ul className="space-y-1">
                                {insight.actionItems.map((item, index) => (
                                  <li key={index} className="text-xs text-gray-300 flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

