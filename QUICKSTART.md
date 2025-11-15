# Quick Start Guide

Get started with the Self-Actualization Platform in minutes!

## 🚀 Installation

1. **Navigate to the project directory:**
   ```bash
   cd self-actualization-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables (optional):**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your Anthropic API key if you want AI features:
   ```
   NEXT_PUBLIC_ANTHROPIC_API_KEY=your_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 First Steps

### 1. Explore the Dashboard
- The home page shows your stats and quick actions
- Navigate using the top menu

### 2. Set Up Your Identity
- Go to **Identity** → Add your core values
- Set priorities (1-10) for each value
- Track alignment between values and actions

### 3. Assess Your Life Wheel
- Go to **Life Wheel** → Rate each life area (0-10)
- View your life balance score
- Identify areas that need attention

### 4. Start Tracking
- **Mood**: Use Quick Mood Check on the dashboard
- **Habits**: Add habits and check them off daily
- Build streaks and track progress

### 5. Get AI Insights (if API key is set)
- Go to **Insights** → Click "Generate Insights"
- Discover patterns in your data
- Get actionable recommendations

### 6. Chat with AI Coach (if API key is set)
- Go to **AI Coach** → Ask questions
- Get personalized guidance
- Receive coaching based on your data

## 🎯 Key Features

### Identity Dashboard
- **Core Values**: Define what matters most to you
- **Priority Ranking**: Drag to reorder values
- **Alignment Tracking**: See how well actions match values

### Life Wheel
- **8 Life Areas**: Career, Health, Relationships, Growth, Finance, Fun, Environment, Spirituality
- **Visual Assessment**: See your life balance at a glance
- **Balance Score**: Get a quantifiable balance metric

### Mood Tracking
- **Quick Check-ins**: Rate your mood (1-10)
- **Energy Levels**: Track physical, mental, emotional, spiritual energy
- **Pattern Recognition**: Discover what affects your mood

### Habit Tracking
- **Daily Habits**: Add and track habits
- **Streak Tracking**: Build momentum with streaks
- **Progress Visualization**: See your habit garden grow

### AI Features (requires API key)
- **Insights**: Discover patterns and correlations
- **Coaching**: Get personalized guidance
- **Recommendations**: Receive actionable advice

## 💾 Data Storage

- All data is stored locally in your browser (localStorage)
- Your data never leaves your device
- Export your data anytime (coming soon)
- No account required for MVP

## 🐛 Troubleshooting

### AI Features Not Working
- Make sure you've set `NEXT_PUBLIC_ANTHROPIC_API_KEY` in `.env.local`
- Restart the development server after adding the key
- Check the browser console for errors

### Data Not Persisting
- Check that localStorage is enabled in your browser
- Clear browser cache and try again
- Data is stored per browser/device

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Check Node.js version (18+ required)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Explore all features in the platform
- Start tracking your growth journey
- Share feedback and suggestions

## 🎨 Customization

### Colors
- Edit `app/globals.css` to customize colors
- Update CSS variables for theme colors

### Life Areas
- Edit `components/life-wheel/LifeWheel.tsx`
- Modify the `defaultAreas` array

### Features
- Add new tracking categories
- Create custom visualizations
- Extend AI insights

---

**Happy growing! 🌱✨**

