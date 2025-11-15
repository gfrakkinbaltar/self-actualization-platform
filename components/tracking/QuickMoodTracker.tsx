'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Smile, Frown, Meh } from 'lucide-react';
import { LocalStorage } from '@/lib/storage/localStorage';
import { generateId } from '@/lib/utils';
import type { MoodEntry } from '@/types';

export function QuickMoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [energy, setEnergy] = useState({ physical: 5, mental: 5, emotional: 5, spiritual: 5 });
  const [showDetails, setShowDetails] = useState(false);

  const handleMoodSelect = (mood: number) => {
    setSelectedMood(mood);
    setShowDetails(true);
  };

  const handleSave = () => {
    if (selectedMood === null) return;

    const entry: MoodEntry = {
      id: generateId(),
      userId: 'user',
      timestamp: new Date(),
      mood: selectedMood,
      energy,
      emotions: [],
      stress: {
        level: 5,
        type: 'other',
      },
    };

    LocalStorage.addMoodEntry(entry);
    
    // Reset
    setSelectedMood(null);
    setShowDetails(false);
    setEnergy({ physical: 5, mental: 5, emotional: 5, spiritual: 5 });
    
    alert('Mood logged successfully!');
  };

  const moods = [
    { value: 1, icon: Frown, label: 'Very Low', color: 'text-red-400' },
    { value: 2, icon: Frown, label: 'Low', color: 'text-orange-400' },
    { value: 3, icon: Meh, label: 'Below Avg', color: 'text-yellow-400' },
    { value: 4, icon: Meh, label: 'Average', color: 'text-yellow-500' },
    { value: 5, icon: Meh, label: 'Neutral', color: 'text-gray-400' },
    { value: 6, icon: Smile, label: 'Above Avg', color: 'text-blue-400' },
    { value: 7, icon: Smile, label: 'Good', color: 'text-green-400' },
    { value: 8, icon: Smile, label: 'Great', color: 'text-green-500' },
    { value: 9, icon: Smile, label: 'Excellent', color: 'text-emerald-400' },
    { value: 10, icon: Smile, label: 'Amazing', color: 'text-emerald-500' },
  ];

  return (
    <div className="glass rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-semibold mb-4">Quick Mood Check</h2>
      
      {!showDetails ? (
        <div className="space-y-4">
          <p className="text-gray-400 text-sm">How are you feeling right now?</p>
          <div className="grid grid-cols-5 gap-2">
            {moods.map((mood) => {
              const Icon = mood.icon;
              const isSelected = selectedMood === mood.value;
              return (
                <button
                  key={mood.value}
                  onClick={() => handleMoodSelect(mood.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-blue-500 bg-blue-500/20'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${mood.color}`} />
                  <div className="text-xs text-gray-400">{mood.value}</div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div>
            <p className="text-sm text-gray-400 mb-4">Rate your energy levels:</p>
            
            {(['physical', 'mental', 'emotional', 'spiritual'] as const).map((type) => (
              <div key={type} className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium capitalize">{type}</span>
                  <span className="text-sm text-gray-400">{energy[type]}/10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={energy[type]}
                  onChange={(e) => setEnergy({ ...energy, [type]: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
            ))}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
            >
              Save Entry
            </button>
            <button
              onClick={() => {
                setShowDetails(false);
                setSelectedMood(null);
              }}
              className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

