# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm install     # Install dependencies
npm run dev     # Start development server (Vite)
npm run build   # Production build
```

**Deployment:** Project deploys to Vercel under the Agentman team. Run `vercel` to deploy preview, `vercel --prod` for production.

## Architecture Overview

This is a **Medman Command Center** - a real-time operational dashboard for medical practice staff to monitor patient flow, agent activities, and revenue cycle management.

### Tech Stack
- React 18 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- Radix UI primitives (40+ accessible components in `src/app/components/ui/`)
- Recharts for data visualization

### Path Alias
`@` maps to `./src` (configured in vite.config.ts)

### Core Structure

```
src/
├── main.tsx                 # Entry point
├── types.ts                 # Main TypeScript types (Patient, Action, DenialItem, etc.)
├── app/
│   ├── App.tsx              # Root component with view/modal state management
│   ├── components/          # Feature components
│   │   ├── ui/              # Radix UI component library
│   │   ├── DailyCommandCenter.tsx
│   │   ├── WeeklyRollupView.tsx
│   │   ├── MonthlyAnalyticsView.tsx
│   │   ├── AgentFeedView.tsx
│   │   ├── DenialManagementView.tsx
│   │   ├── PatientDetailModal.tsx
│   │   ├── NextBestActionModal.tsx
│   │   └── [PatientCard, JourneyProgress, StatusBadge, etc.]
│   ├── data/mockData.ts     # Sample data for development
│   ├── types/medman.ts      # Additional type definitions
│   └── utils/formatters.ts  # Helper functions
└── styles/
    ├── tailwind.css         # Global styles
    └── theme.css            # Design tokens
```

### View Architecture

The app has a three-tier view hierarchy managed in `App.tsx`:

1. **Main Views** (ViewType: `day` | `week` | `month`)
   - DailyCommandCenter - Patient-level detail
   - WeeklyRollupView - Aggregated weekly metrics
   - MonthlyAnalyticsView - Trend analysis with charts

2. **Sub-Views** (SubViewType: `agent` | `denial` | null)
   - AgentFeedView - Agent-specific activity results
   - DenialManagementView - Appeals workflow

3. **Modals**
   - PatientDetailModal - Full patient journey details
   - NextBestActionModal - Action logging interface

### Key Domain Types

- **Patient**: Core entity with journey stages, agent activities, and action state
- **JourneyStage**: Status tracking (`completed` | `failed` | `in-progress` | `pending` | `not-reached`)
- **Action**: Represents a "next best action" with outcomes and scripts
- **DenialItem**: Insurance denial with AI agent analysis

### Design System

Status colors used throughout:
- Green (#10B981): Success/Completed
- Amber (#F59E0B): Warning/Needs Attention
- Red (#EF4444): Failed/Denied
- Blue (#3B82F6): In Progress
- Gray (#9CA3AF): Pending/Inactive

Uses `bg-agentman-50` as the base background color.
