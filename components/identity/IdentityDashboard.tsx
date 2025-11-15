'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Star, Sparkles } from 'lucide-react';
import { LocalStorage } from '@/lib/storage/localStorage';
import { generateId } from '@/lib/utils';
import type { CoreValue, IdentityTrait } from '@/types';

export function IdentityDashboard() {
  const [values, setValues] = useState<CoreValue[]>([]);
  const [traits, setTraits] = useState<IdentityTrait[]>([]);
  const [showAddValue, setShowAddValue] = useState(false);
  const [newValue, setNewValue] = useState({ name: '', description: '', priority: 5 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const loadedValues = LocalStorage.getValues();
    const loadedTraits = LocalStorage.getIdentityTraits();
    setValues(loadedValues.sort((a, b) => b.priority - a.priority));
    setTraits(loadedTraits);
  };

  const handleAddValue = () => {
    if (!newValue.name.trim()) return;
    
    const value: CoreValue = {
      id: generateId(),
      name: newValue.name,
      description: newValue.description,
      priority: newValue.priority,
      alignment: 50, // Default
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    LocalStorage.addValue(value);
    loadData();
    setNewValue({ name: '', description: '', priority: 5 });
    setShowAddValue(false);
  };

  const handleUpdatePriority = (id: string, newPriority: number) => {
    LocalStorage.updateValue(id, { priority: newPriority });
    loadData();
  };

  const handleDeleteValue = (id: string) => {
    if (confirm('Are you sure you want to delete this value?')) {
      LocalStorage.deleteValue(id);
      loadData();
    }
  };

  const handleUpdateAlignment = (id: string, alignment: number) => {
    LocalStorage.updateValue(id, { alignment });
    loadData();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Who Am I?</h1>
        <p className="text-gray-400">
          Your identity is a constellation of values, traits, and beliefs. Explore and refine who you are.
        </p>
      </div>

      {/* Core Values */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold flex items-center space-x-2">
            <Star className="w-6 h-6 text-yellow-400" />
            <span>Core Values</span>
          </h2>
          <button
            onClick={() => setShowAddValue(!showAddValue)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Value</span>
          </button>
        </div>

        {/* Add Value Form */}
        {showAddValue && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-4 rounded-lg bg-white/5 border border-white/10"
          >
            <input
              type="text"
              placeholder="Value name (e.g., Authenticity, Growth, Family)"
              value={newValue.name}
              onChange={(e) => setNewValue({ ...newValue, name: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 mb-3"
            />
            <textarea
              placeholder="Description (optional)"
              value={newValue.description}
              onChange={(e) => setNewValue({ ...newValue, description: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 mb-3"
              rows={2}
            />
            <div className="flex items-center space-x-4 mb-3">
              <label className="text-sm text-gray-400">Priority:</label>
              <input
                type="range"
                min="1"
                max="10"
                value={newValue.priority}
                onChange={(e) => setNewValue({ ...newValue, priority: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-sm font-semibold w-8">{newValue.priority}</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleAddValue}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
              >
                Add Value
              </button>
              <button
                onClick={() => setShowAddValue(false)}
                className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}

        {/* Values List */}
        {values.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-600" />
            <p>No values yet. Add your first core value to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {values.map((value, index) => (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{value.name}</h3>
                    {value.description && (
                      <p className="text-sm text-gray-400">{value.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeleteValue(value.id)}
                    className="p-2 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Priority */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Priority</span>
                      <span className="text-sm font-semibold">{value.priority}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={value.priority}
                      onChange={(e) => handleUpdatePriority(value.id, parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  {/* Alignment */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Alignment with Actions</span>
                      <span className="text-sm font-semibold">{value.alignment}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value.alignment}
                      onChange={(e) => handleUpdateAlignment(value.id, parseInt(e.target.value))}
                      className="w-full"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      How well do your daily actions align with this value?
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Identity Traits */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h2 className="text-2xl font-semibold mb-4 flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <span>Identity Traits</span>
        </h2>
        {traits.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>Identity traits visualization coming soon...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {traits.map((trait) => (
              <div key={trait.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h3 className="font-semibold mb-2">{trait.name}</h3>
                <div className="text-sm text-gray-400">
                  <p>Importance: {trait.importance}%</p>
                  <p>Brightness: {trait.brightness}%</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

