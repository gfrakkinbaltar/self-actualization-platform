'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, AlertCircle } from 'lucide-react';
import { LocalStorage } from '@/lib/storage/localStorage';
import { generateId, calculateLifeWheelBalance } from '@/lib/utils';
import type { LifeArea, LifeWheel as LifeWheelType } from '@/types';

const defaultAreas: Omit<LifeArea, 'id' | 'lastUpdated'>[] = [
  { name: 'Career/Purpose', icon: '💼', color: '#3b82f6', currentRating: 5 },
  { name: 'Health & Fitness', icon: '💪', color: '#10b981', currentRating: 5 },
  { name: 'Relationships & Love', icon: '❤️', color: '#f43f5e', currentRating: 5 },
  { name: 'Personal Growth', icon: '🌱', color: '#8b5cf6', currentRating: 5 },
  { name: 'Finance & Security', icon: '💰', color: '#f59e0b', currentRating: 5 },
  { name: 'Fun & Recreation', icon: '🎉', color: '#ec4899', currentRating: 5 },
  { name: 'Environment/Home', icon: '🏠', color: '#14b8a6', currentRating: 5 },
  { name: 'Spirituality/Meaning', icon: '✨', color: '#a855f7', currentRating: 5 },
];

export function LifeWheelComponent() {
  const [wheel, setWheel] = useState<LifeWheelType | null>(null);
  const [areas, setAreas] = useState<LifeArea[]>([]);
  const [balance, setBalance] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    loadWheel();
  }, []);

  useEffect(() => {
    if (areas.length > 0) {
      // Delay to ensure canvas is rendered
      const timer = setTimeout(() => {
        drawWheel();
        setBalance(calculateLifeWheelBalance(areas));
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [areas]);

  useEffect(() => {
    const handleResize = () => {
      if (areas.length > 0) {
        drawWheel();
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [areas]);

  const loadWheel = () => {
    let loadedWheel = LocalStorage.getLifeWheel();
    if (!loadedWheel) {
      // Create default wheel
      const newAreas: LifeArea[] = defaultAreas.map(area => ({
        ...area,
        id: generateId(),
        lastUpdated: new Date(),
      }));

      loadedWheel = {
        id: generateId(),
        userId: 'user',
        areas: newAreas,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      LocalStorage.setLifeWheel(loadedWheel);
    }
    setWheel(loadedWheel);
    setAreas(loadedWheel.areas);
  };

  const updateRating = (areaId: string, rating: number) => {
    const updatedAreas = areas.map(area =>
      area.id === areaId
        ? { ...area, currentRating: rating, lastUpdated: new Date() }
        : area
    );
    setAreas(updatedAreas);

    if (wheel) {
      const updatedWheel: LifeWheelType = {
        ...wheel,
        areas: updatedAreas,
        updatedAt: new Date(),
      };
      LocalStorage.setLifeWheel(updatedWheel);
      setWheel(updatedWheel);
    }
  };

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const size = Math.min(600, window.innerWidth - 64);
    canvas.width = size;
    canvas.height = size;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    const numAreas = areas.length;
    const angleStep = (2 * Math.PI) / numAreas;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circles (1-10 scale)
    for (let i = 1; i <= 10; i++) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, (radius * i) / 10, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Draw filled areas (spider chart style)
    ctx.save();
    ctx.beginPath();
    areas.forEach((area, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const areaRadius = (radius * area.currentRating) / 10;
      const x = centerX + Math.cos(angle) * areaRadius;
      const y = centerY + Math.sin(angle) * areaRadius;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Draw individual area segments and labels
    areas.forEach((area, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const areaRadius = (radius * area.currentRating) / 10;

      // Draw area line
      ctx.strokeStyle = area.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * areaRadius,
        centerY + Math.sin(angle) * areaRadius
      );
      ctx.stroke();

      // Draw area point
      ctx.fillStyle = area.color;
      ctx.beginPath();
      ctx.arc(
        centerX + Math.cos(angle) * areaRadius,
        centerY + Math.sin(angle) * areaRadius,
        5,
        0,
        2 * Math.PI
      );
      ctx.fill();

      // Draw dividing lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      );
      ctx.stroke();

      // Draw labels
      const labelAngle = angle + angleStep / 2;
      const labelRadius = radius + 40;
      const labelX = centerX + Math.cos(labelAngle) * labelRadius;
      const labelY = centerY + Math.sin(labelAngle) * labelRadius;

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(area.icon || '•', labelX, labelY - 12);
      ctx.font = '12px Inter';
      ctx.fillStyle = '#9ca3af';
      const words = area.name.split(' ');
      words.forEach((word, i) => {
        ctx.fillText(word, labelX, labelY + i * 14 + 2);
      });
    });

    // Draw center circle
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fill();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Life Wheel</h1>
        <p className="text-gray-400">
          Assess how balanced your life is across different areas. Aim for harmony.
        </p>
      </div>

      {/* Balance Score */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Life Balance</h2>
            <p className="text-gray-400 text-sm">
              {balance >= 80
                ? 'Excellent balance! Your life areas are well-harmonized.'
                : balance >= 60
                ? 'Good balance. Some areas may need attention.'
                : 'Consider focusing on areas that are out of balance.'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-blue-400">{Math.round(balance)}</div>
            <div className="text-sm text-gray-400">Balance Score</div>
          </div>
        </div>
      </div>

      {/* Wheel Visualization */}
      <div className="glass rounded-2xl p-8 border border-white/10 flex justify-center">
        <canvas
          ref={canvasRef}
          className="w-full max-w-2xl"
          style={{ maxWidth: '600px', aspectRatio: '1' }}
        />
      </div>

      {/* Area Ratings */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h2 className="text-2xl font-semibold mb-6">Rate Each Area</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {areas.map((area) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{area.icon}</span>
                  <div>
                    <h3 className="font-semibold">{area.name}</h3>
                    <p className="text-sm text-gray-400">Rate 1-10</p>
                  </div>
                </div>
                <div className="text-2xl font-bold" style={{ color: area.color }}>
                  {area.currentRating}
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={area.currentRating}
                onChange={(e) => updateRating(area.id, parseInt(e.target.value))}
                className="w-full"
                style={{
                  accentColor: area.color,
                }}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Needs Work</span>
                <span>Thriving</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

