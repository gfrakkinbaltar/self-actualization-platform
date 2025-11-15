// AI Life Coach using Claude API
import Anthropic from '@anthropic-ai/sdk';
import type { AIInsight, MoodEntry, Habit, Goal, JournalEntry } from '@/types';

// Initialize Anthropic client
// Note: In production, API calls should be made server-side
function getAnthropicClient() {
  const apiKey = typeof window !== 'undefined' 
    ? (window as any).__ANTHROPIC_API_KEY__ || process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || ''
    : process.env.ANTHROPIC_API_KEY || process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || '';
  
  return new Anthropic({
    apiKey,
  });
}

export interface CoachMessage {
  role: 'user' | 'assistant';
  content: string;
}

export class AICoach {
  private static async generateResponse(messages: CoachMessage[]): Promise<string> {
    try {
      const anthropic = getAnthropicClient();
      if (!anthropic.apiKey) {
        return "AI Coach is not configured. Please set your ANTHROPIC_API_KEY environment variable.";
      }

      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content,
        })),
        system: `You are a warm, encouraging, and insightful life coach. Your role is to help users discover themselves, achieve their goals, and grow into their best selves. You are:

- Warm and supportive, never judgmental
- Ask powerful questions that provoke reflection
- Celebrate wins (big and small)
- Gently point out patterns and blind spots
- Provide actionable insights based on data
- Remember context from past conversations
- Use evidence-based coaching techniques (CBT, Positive Psychology, Maslow's Hierarchy)

Always be encouraging and help users see their growth, even in challenges.`,
      });

      return response.content[0].type === 'text' ? response.content[0].text : '';
    } catch (error) {
      console.error('AI Coach error:', error);
      return "I'm having trouble connecting right now. Please try again later.";
    }
  }

  static async getInsights(data: {
    moods?: MoodEntry[];
    habits?: Habit[];
    goals?: Goal[];
    journals?: JournalEntry[];
  }): Promise<AIInsight[]> {
    const insights: AIInsight[] = [];

    try {
      // Analyze mood patterns
      if (data.moods && data.moods.length > 7) {
        const recentMoods = data.moods.slice(-30);
        const avgMood = recentMoods.reduce((sum, m) => sum + m.mood, 0) / recentMoods.length;
        
        // Check for patterns
        const weekdayMoods: { [key: number]: number[] } = {};
        recentMoods.forEach(m => {
          const day = new Date(m.timestamp).getDay();
          if (!weekdayMoods[day]) weekdayMoods[day] = [];
          weekdayMoods[day].push(m.mood);
        });

        // Find best day
        let bestDay = -1;
        let bestAvg = 0;
        Object.entries(weekdayMoods).forEach(([day, moods]) => {
          const avg = moods.reduce((a, b) => a + b, 0) / moods.length;
          if (avg > bestAvg) {
            bestAvg = avg;
            bestDay = parseInt(day);
          }
        });

        if (bestDay !== -1) {
          const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
          insights.push({
            id: `insight-${Date.now()}-1`,
            userId: 'user',
            type: 'pattern',
            title: 'Your Best Day',
            description: `You tend to feel best on ${dayNames[bestDay]}s, with an average mood of ${bestAvg.toFixed(1)}/10.`,
            confidence: 75,
            dataPoints: ['mood', 'weekly-pattern'],
            actionable: true,
            actionItems: [`Schedule important activities on ${dayNames[bestDay]}s`, 'Reflect on what makes this day special'],
            createdAt: new Date(),
          });
        }

        // Energy correlation
        const highEnergyDays = recentMoods.filter(m => 
          m.energy.physical > 7 && m.energy.mental > 7
        );
        if (highEnergyDays.length > 0) {
          const highEnergyMoods = highEnergyDays.map(m => m.mood);
          const avgHighEnergyMood = highEnergyMoods.reduce((a, b) => a + b, 0) / highEnergyMoods.length;
          
          if (avgHighEnergyMood > avgMood + 1) {
            insights.push({
              id: `insight-${Date.now()}-2`,
              userId: 'user',
              type: 'correlation',
              title: 'Energy and Mood Connection',
              description: `When your physical and mental energy are both high (>7), your mood averages ${avgHighEnergyMood.toFixed(1)}/10, compared to ${avgMood.toFixed(1)}/10 overall.`,
              confidence: 80,
              dataPoints: ['energy', 'mood'],
              actionable: true,
              actionItems: ['Focus on activities that boost both physical and mental energy', 'Prioritize sleep and exercise'],
              createdAt: new Date(),
            });
          }
        }
      }

      // Analyze habits
      if (data.habits && data.habits.length > 0) {
        const strugglingHabits = data.habits.filter(h => h.streak < 3);
        const thrivingHabits = data.habits.filter(h => h.streak > 7);
        
        if (strugglingHabits.length > 0) {
          insights.push({
            id: `insight-${Date.now()}-3`,
            userId: 'user',
            type: 'recommendation',
            title: 'Habits Needing Attention',
            description: `You have ${strugglingHabits.length} habit${strugglingHabits.length > 1 ? 's' : ''} with low streaks. Consider breaking them down into smaller, more achievable actions.`,
            confidence: 70,
            dataPoints: ['habits', 'streaks'],
            actionable: true,
            actionItems: ['Review why these habits are struggling', 'Try the "Tiny Habits" method - start ridiculously small'],
            createdAt: new Date(),
          });
        }

        if (thrivingHabits.length > 0) {
          insights.push({
            id: `insight-${Date.now()}-4`,
            userId: 'user',
            type: 'pattern',
            title: 'Your Strengths',
            description: `You're maintaining ${thrivingHabits.length} habit${thrivingHabits.length > 1 ? 's' : ''} with strong streaks! These are your keystone habits.`,
            confidence: 85,
            dataPoints: ['habits', 'success'],
            actionable: true,
            actionItems: ['Use these successful habits as anchors for new habits', 'Celebrate these wins'],
            createdAt: new Date(),
          });
        }
      }

      // Analyze goals
      if (data.goals && data.goals.length > 0) {
        const activeGoals = data.goals.filter(g => g.status === 'in-progress');
        const completedGoals = data.goals.filter(g => g.status === 'completed');
        const stuckGoals = data.goals.filter(g => 
          g.status === 'in-progress' && 
          g.updatedAt && 
          new Date().getTime() - new Date(g.updatedAt).getTime() > 30 * 24 * 60 * 60 * 1000
        );

        if (stuckGoals.length > 0) {
          insights.push({
            id: `insight-${Date.now()}-5`,
            userId: 'user',
            type: 'anomaly',
            title: 'Goals Needing Attention',
            description: `You have ${stuckGoals.length} goal${stuckGoals.length > 1 ? 's' : ''} that haven't been updated in over a month. They might need to be broken down further or reassessed.`,
            confidence: 75,
            dataPoints: ['goals', 'progress'],
            actionable: true,
            actionItems: ['Review and break down stuck goals into smaller steps', 'Set weekly milestones'],
            createdAt: new Date(),
          });
        }

        if (completedGoals.length > 0) {
          insights.push({
            id: `insight-${Date.now()}-6`,
            userId: 'user',
            type: 'pattern',
            title: 'Achievement Unlocked',
            description: `Congratulations! You've completed ${completedGoals.length} goal${completedGoals.length > 1 ? 's' : ''}. Your progress shows dedication and growth.`,
            confidence: 100,
            dataPoints: ['goals', 'achievements'],
            actionable: false,
            createdAt: new Date(),
          });
        }
      }

    } catch (error) {
      console.error('Error generating insights:', error);
    }

    return insights;
  }

  static async chat(messages: CoachMessage[], context?: {
    recentMoods?: MoodEntry[];
    currentGoals?: Goal[];
    habits?: Habit[];
  }): Promise<string> {
    let systemContext = '';
    
    if (context) {
      if (context.recentMoods && context.recentMoods.length > 0) {
        const avgMood = context.recentMoods.reduce((sum, m) => sum + m.mood, 0) / context.recentMoods.length;
        systemContext += `\nUser's recent average mood: ${avgMood.toFixed(1)}/10.`;
      }
      if (context.currentGoals) {
        systemContext += `\nUser has ${context.currentGoals.length} active goals.`;
      }
      if (context.habits) {
        const activeHabits = context.habits.filter(h => h.streak > 0);
        systemContext += `\nUser is tracking ${activeHabits.length} active habits.`;
      }
    }

    const fullMessages: CoachMessage[] = [
      {
        role: 'user',
        content: `Context about the user:${systemContext}\n\nUser's question or message: ${messages[messages.length - 1].content}`,
      },
    ];

    return this.generateResponse(fullMessages);
  }

  static async generateReflection(journals: JournalEntry[]): Promise<string> {
    if (journals.length === 0) {
      return "I'd love to help you reflect, but I need some journal entries to work with. Try writing about your week first!";
    }

    const recentJournals = journals.slice(-10);
    const journalText = recentJournals.map(j => j.content).join('\n\n');

    const messages: CoachMessage[] = [
      {
        role: 'user',
        content: `Based on these journal entries, provide a thoughtful reflection on patterns, growth, and insights:\n\n${journalText}`,
      },
    ];

    return this.generateResponse(messages);
  }
}

