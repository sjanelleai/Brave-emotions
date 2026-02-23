# Brave Practice

## Overview
Brave Practice is a calm, structured emotional training app for kids ages 5-9 that helps them build self-regulation, assertive communication, conflict navigation, and confidence through rehearsal.

**North Star:** Child initiates calm assertiveness in real moments without adult prompting.

## Architecture
- **Frontend**: React + TypeScript + Vite with Tailwind CSS and shadcn/ui components
- **Backend**: Express server (minimal, mostly serves frontend)
- **Data**: LocalStorage for progress persistence (no database needed)
- **Animations**: Framer Motion for smooth transitions

## Key Features (v2.3)
1. **Home Screen** - Level badge, progress card, Train button, second player toggle with name inputs
2. **Unified Practice Flow** - Scenario → Optional Breathing → Role Select → Response → Reflection → Leadership → Complete
3. **Dual-Role Scenarios** - 20 curated scenarios with hurt/powerful perspectives and role-based reflections
4. **Together Mode** - Two kids take turns on same device with turn-taking logic
5. **Calm Breathing** - Configurable (once per day default), always available via "Calm First" button
6. **Identity Progression** - Beginner (0-3) → Steady (4-7) → Brave (8-11) → Leader (12+)
7. **Parent Mode** - Hidden (long-press title 3s), shows stats, session logs, reset/clear options

## Project Structure
```
client/src/
  components/
    Home.tsx - Home screen with level badge, train button, second player toggle
    PracticeFlow.tsx - Unified practice flow orchestrator (solo + together)
    CalmBreathing.tsx - 3-breath animated breathing exercise (configurable cadence)
    RoleSelect.tsx - Hurt/Powerful role selection with "Calm First" button
    ResponseSelect.tsx - 3 response options (passive/aggressive/brave) with feedback
    ReflectionStep.tsx - 3 role-based reflection questions
    LeadershipReflection.tsx - Shared leadership question
    SessionComplete.tsx - Completion with rotating encouragement + level-up celebration
    ParentMode.tsx - Parent dashboard with logs, stats, reset/clear
  data/
    scenarios.ts - 20 curated dual-role scenarios with reflections + leadership questions
  lib/
    storage.ts - LocalStorage helpers, types, breath cadence logic
    levels.ts - Level computation and config
  pages/
    home-page.tsx - Main page orchestrating home/practice/parent views
```

## LocalStorage Keys
- `bp_progress_v2` - Progress (sessionsCompleted, level)
- `bp_sessions_v2` - Session logs with participants array
- `bp_settings_v1` - Settings (secondPlayer, names, breathCadence)

## Design Tokens
- Primary: Teal (174 58% 39%) - calm, trustworthy
- Accent: Warm amber (38 60% 92%) - encouraging
- Font: Plus Jakarta Sans - friendly, modern
- Warm cream background for light mode

## User Preferences
- Kid-friendly, large touch targets (iPad-optimized)
- No login/accounts, no backend persistence
- Mastery-driven, no streaks or daily pressure
- No gamification (no points, coins, streaks, leaderboards)
- Breathing is co-regulation tool, kept as configurable step

## How to Add/Edit Scenarios
Edit `client/src/data/scenarios.ts`. Each scenario has: id, prompt, 3 options (passive/aggressive/brave), whyBrave explanation, hurt/powerful reflections (3 questions each), and a leadershipQuestion.

## How to Access Parent Mode
Long-press the "Brave Practice" title on the home screen for 3 seconds.
