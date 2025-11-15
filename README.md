# Self-Actualization Platform

**Transform data into self-knowledge. Transform self-knowledge into growth.**

A comprehensive personal growth platform that helps you discover who you are, track your journey, and become your best self. Built with Next.js 14, TypeScript, and modern web technologies.

## 🌟 Features

### Phase 1 MVP (Current)

- **Identity Dashboard** - Explore your core values, personality traits, and identity
- **Life Wheel Assessment** - Visualize balance across 8 life areas
- **Mood & Energy Tracking** - Quick mood check-ins with energy level tracking
- **Habit Tracking** - Build and track daily habits with streak tracking
- **AI Life Coach** - Get personalized insights and coaching (requires Claude API key)
- **AI Insights** - Discover patterns, correlations, and recommendations in your data

### Coming Soon

- Goal setting and tracking
- Journaling with AI-powered reflections
- Advanced visualizations (3D landscapes, mood rivers, identity constellations)
- Time tracking and energy audit
- Relationship dashboard
- Ikigai (Purpose) Finder
- Vision board and future self visualization
- Weekly reviews and milestone celebrations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- (Optional) Anthropic API key for AI features

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd self-actualization-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_ANTHROPIC_API_KEY=your_api_key_here
   ```
   > Note: AI features are optional. The app works without an API key, but AI coaching and insights won't be available.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
self-actualization-platform/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   ├── identity/            # Identity dashboard page
│   ├── life-wheel/          # Life wheel assessment page
│   ├── goals/               # Goals page
│   ├── habits/              # Habits page
│   ├── tracking/            # Tracking page
│   ├── coaching/            # AI coach page
│   ├── journal/             # Journal page
│   ├── insights/            # AI insights page
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── dashboard/           # Dashboard components
│   ├── identity/            # Identity components
│   ├── life-wheel/          # Life wheel components
│   ├── tracking/            # Tracking components
│   └── visualizations/      # Chart and visualization components
├── lib/                     # Utilities and helpers
│   ├── ai/                  # AI integration
│   ├── storage/             # Data storage (localStorage)
│   └── utils.ts             # Utility functions
├── types/                   # TypeScript type definitions
└── README.md
```

## 🎨 Design Philosophy

- **Inspirational and Uplifting** - Warm, encouraging, aspirational design
- **Data as Art** - Beautiful, frame-worthy visualizations
- **Personal and Intimate** - Feels like a private sanctuary
- **Futuristic but Warm** - Sci-fi dashboards meet cozy journaling
- **Color Psychology** - Colors adapt to user's emotional state

## 🔒 Privacy & Data

- **Local Storage** - All data is stored locally in your browser
- **No External Tracking** - Your data never leaves your device
- **Encryption Ready** - Architecture supports end-to-end encryption
- **Export Available** - Export your data at any time

> Note: Current MVP uses browser localStorage. Production version will support PostgreSQL with encryption.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Charts:** Recharts, D3.js
- **3D:** Three.js, React Three Fiber
- **AI:** Claude API (Anthropic)
- **UI Components:** Radix UI, Lucide Icons

## 📝 Usage

### Identity Dashboard

1. Navigate to **Identity** from the main menu
2. Add your core values with priority rankings
3. Track alignment between your values and actions
4. Explore identity traits and personality dimensions

### Life Wheel

1. Navigate to **Life Wheel** from the main menu
2. Rate each life area (0-10)
3. View your life balance score
4. Identify areas that need attention

### Mood Tracking

1. Use the **Quick Mood Check** on the dashboard
2. Select your current mood (1-10)
3. Rate your energy levels (physical, mental, emotional, spiritual)
4. Track patterns over time

### Habit Tracking

1. Add habits from the **Habits** page
2. Check off habits daily
3. Build streaks and track progress
4. View habit strength and consistency

### AI Coach

1. Navigate to **AI Coach** from the main menu
2. Ask questions about your goals, habits, or data
3. Get personalized guidance and insights
4. Receive actionable recommendations

### AI Insights

1. Navigate to **Insights** from the main menu
2. Click **Generate Insights** to analyze your data
3. Discover patterns, correlations, and anomalies
4. Get actionable recommendations

## 🔮 Future Features

### Phase 2
- Goal hierarchy system (vision → annual → quarterly → monthly → weekly → daily)
- Advanced habit architecture (keystone habits, habit stacking)
- Comprehensive time tracking
- Relationship dashboard
- Journaling with AI-powered reflections

### Phase 3
- 3D visualizations (life landscapes, identity constellations)
- Ikigai (Purpose) Finder
- Vision board and future self visualization
- Weekly review ritual
- Milestone celebrations

### Phase 4
- Community features and accountability partners
- Expert integrations (therapists, coaches)
- Data integrations (Apple Health, Google Fit, etc.)
- Mobile apps (iOS, Android)
- Advanced analytics and predictive modeling

## 🤝 Contributing

Contributions are welcome! This is a personal growth platform, so any features that help people become their best selves are encouraged.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Inspired by Gyroscope, Notion, Calm, Apple Health
- Built with modern web technologies
- Designed with attention to detail and user experience

---

**Transform your life. Discover yourself. Become who you're meant to be.** ✨
