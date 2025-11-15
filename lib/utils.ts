import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

export function getDaysAgo(date: Date | string): number {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function calculateProgress(current: number, target: number): number {
  if (target === 0) return 0;
  return Math.min(100, Math.max(0, (current / target) * 100));
}

export function getColorForMood(mood: number): string {
  if (mood >= 8) return 'text-green-400';
  if (mood >= 6) return 'text-blue-400';
  if (mood >= 4) return 'text-yellow-400';
  if (mood >= 2) return 'text-orange-400';
  return 'text-red-400';
}

export function getColorForEnergy(energy: number): string {
  if (energy >= 8) return 'bg-green-500';
  if (energy >= 6) return 'bg-blue-500';
  if (energy >= 4) return 'bg-yellow-500';
  if (energy >= 2) return 'bg-orange-500';
  return 'bg-red-500';
}

export function calculateLifeWheelBalance(areas: { currentRating: number }[]): number {
  if (areas.length === 0) return 0;
  const ratings = areas.map(a => a.currentRating);
  const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
  const variance = ratings.reduce((sum, r) => sum + Math.pow(r - avg, 2), 0) / ratings.length;
  const balance = 100 - (Math.sqrt(variance) * 10); // Lower variance = higher balance
  return Math.max(0, Math.min(100, balance));
}

export function calculatePurposeScore(ikigai: {
  whatYouLove: string[];
  whatYoureGoodAt: string[];
  whatWorldNeeds: string[];
  whatYouCanBePaidFor: string[];
}): number {
  const allItems = [
    ...ikigai.whatYouLove,
    ...ikigai.whatYoureGoodAt,
    ...ikigai.whatWorldNeeds,
    ...ikigai.whatYouCanBePaidFor,
  ];
  
  if (allItems.length === 0) return 0;
  
  // Find items that appear in multiple categories
  const itemCounts = new Map<string, number>();
  allItems.forEach(item => {
    itemCounts.set(item, (itemCounts.get(item) || 0) + 1);
  });
  
  // Items in all 4 categories (ikigai zone) = 100 points
  // Items in 3 categories = 75 points
  // Items in 2 categories = 50 points
  // Items in 1 category = 25 points
  let totalScore = 0;
  itemCounts.forEach((count) => {
    if (count === 4) totalScore += 100;
    else if (count === 3) totalScore += 75;
    else if (count === 2) totalScore += 50;
    else totalScore += 25;
  });
  
  const maxPossibleScore = allItems.length * 100;
  return Math.min(100, (totalScore / maxPossibleScore) * 100);
}

