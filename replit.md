# Brave Practice

## Overview
Brave Practice is a calm, structured emotional training app for kids ages 5-9 that helps them build self-regulation, assertive communication, conflict navigation, and confidence through rehearsal.

**North Star:** Child initiates calm assertiveness in real moments without adult prompting.

## Architecture
- **Frontend**: React + TypeScript + Vite with Tailwind CSS and shadcn/ui components
- **Backend**: Express server (minimal, mostly serves frontend)
- **Data**: LocalStorage for progress persistence (no database needed)
- **Animations**: Framer Motion for smooth transitions

## Key Features
1. **Home Screen** - Shows current level, progress, and start training button
2. **Training Flow** - Scenario → Choice → Calm Breathing → Voice Practice → Session Complete
3. **Identity Progression** - Beginner → Steady → Brave → Leader (every 4 sessions)
4. **Parent Mode** - Hidden (long-press title 3s), shows stats and reset option

## Project Structure
```
client/src/
  components/
    Home.tsx - Home screen with level badge and start button
    TrainFlow.tsx - Orchestrates the training session flow
    ScenarioCard.tsx - Shows scenario with 3 choices (passive/aggressive/brave)
    CalmBreathing.tsx - 3-breath animated breathing exercise
    VoicePractice.tsx - Brave script display for out-loud practice
    SessionComplete.tsx - Completion screen with level-up celebration
    ParentMode.tsx - Hidden parent dashboard
  data/
    scenarios.ts - 10 seed scenarios for kids
  lib/
    storage.ts - LocalStorage helpers and types
    levels.ts - Level computation and config
  pages/
    home-page.tsx - Main page orchestrating views
```

## Design Tokens
- Primary: Teal (174 58% 39%) - calm, trustworthy
- Accent: Warm amber (38 60% 92%) - encouraging
- Font: Plus Jakarta Sans - friendly, modern
- Warm cream background for light mode

## User Preferences
- Kid-friendly, large touch targets (iPad-optimized)
- No login/accounts, no backend persistence
- Mastery-driven, no streaks or daily pressure
- "Repeat out loud" voice practice (no recording in MVP)
