# Medman Command Center - Feature Overview

## Overview
A comprehensive real-time operational hub for medical practice staff to monitor patient flow, agent activities, and take immediate action on issues across the revenue cycle.

## Design System

### Color Palette
- **Success/Complete**: Green (#10B981) - Completed stages, passed checks
- **Warning/Attention**: Amber (#F59E0B) - Needs action but not critical
- **Error/Failed**: Red (#EF4444) - Failed checks, denials
- **Pending/In Progress**: Blue (#3B82F6) - Waiting states, processing
- **Neutral/Future**: Gray (#9CA3AF) - Inactive, not yet reached

## Views Implemented

### 1. Daily Command Center (Primary View)
**Purpose**: Main operational view for managing today's patients

**Features**:
- Summary stat cards showing key metrics (Scheduled, Confirmed, Verified, Action Needed, Failed)
- Collapsible sections for "Needs Action" and "On Track" patients
- Patient cards with journey progress visualization
- Filter options by payer, stage, and action status
- Search functionality
- Clickable stat cards to filter results

**Components**:
- SummaryStatCard - Displays key metrics with color coding
- PatientCard - Shows patient info in compact, expanded, or issue states
- JourneyProgress - Visual timeline of patient journey stages

### 2. Patient Journey Detail Modal
**Purpose**: Deep dive into a single patient's full journey and agent activity history

**Features**:
- Complete patient information (DOB, phone, policy number, appointment details)
- Full journey progress visualization
- Agent activity log with timestamps and status
- Next Best Action recommendations
- Quick action buttons (Call, SMS, Mark Resolved)

**Trigger**: Click on patient name or "View Patient Details"

### 3. Weekly Rollup View
**Purpose**: Week-at-a-glance for practice managers with aggregated metrics

**Features**:
- Week summary metrics (Total Patients, Verified, Pass Rate, Unresolved)
- Pipeline flow table showing progression through each stage by day
- Color-coded cells (green=good, amber=pending, red=denied)
- Future states shown as "--"
- Unresolved issues summary with counts and actions needed
- Clickable cells to drill down to patient lists

### 4. Monthly Analytics View
**Purpose**: Trend analysis and performance metrics for practice leadership

**Features**:
- Key metrics with trend indicators (↑/↓ percentages)
- Four interactive charts:
  - Patient Volume by Week (Bar Chart)
  - Verification Rate Trend (Line Chart with target line)
  - Denial Reasons Breakdown (Donut Chart)
  - Collection Rate (Gauge visualization)
- Outstanding items summary table
- Sortable and filterable data

### 5. Agent-Specific Feed View
**Purpose**: See all activity from a specific agent type (e.g., Eligibility Agent)

**Features**:
- Agent summary statistics (Checked, Passed, Failed, Review)
- Organized sections by status (Failed, Needs Review, Passed)
- Quick action buttons for each result
- Collapsible passed items section
- Agent-specific recommendations

**Trigger**: Click on agent type in filter or from summary cards

### 6. Next Best Action Modal
**Purpose**: Quick action interface for executing recommended tasks

**Features**:
- Patient context and issue summary
- Suggested call script
- Outcome logging with multiple options:
  - New insurance provided (with input field)
  - Will call back with info
  - Wants to self-pay
  - Voicemail left
  - No answer - will retry
  - Wrong number
  - Patient wants to cancel
- Notes field for additional context
- Save & Complete action

**Trigger**: Click any action button in patient cards

### 7. Denial Management Sub-View
**Purpose**: Focused view for managing denials and appeals (post-billing stage)

**Features**:
- Denial summary statistics (Active Denials, At Risk Amount, Deadlines, Ready to Appeal)
- Denial queue sorted by deadline
- Urgent indicators for approaching deadlines (≤3 days)
- AI agent analysis for each denial
- Quick actions:
  - Generate Appeal Letter
  - View Claim
  - Mark Write-Off
- Coding recommendations from AI agent

## Component Library

### Cards & Containers
- ✅ PatientCard - Multiple variants (compact, expanded, issue)
- ✅ SummaryStatCard - Clickable metric cards
- ✅ Card - Base card component (from UI library)

### Journey Visualization
- ✅ JourneyProgress - Full journey timeline with status indicators
- ✅ Journey Stage Icons - Completed (✓), Failed (❌), In Progress (🔄), Not Reached (○)

### Data Display
- ✅ Pipeline Table - Weekly rollup with color-coded cells
- ✅ Charts - Bar, Line, Pie, Gauge using Recharts
- ✅ Agent Activity Log - Timestamped entries with status

### Actions & Buttons
- ✅ Primary/Secondary/Outline buttons from UI library
- ✅ Icon buttons for navigation
- ✅ Expand/Collapse toggles

### Navigation & Filters
- ✅ Date selectors with arrow navigation
- ✅ View toggle (Day/Week/Month tabs)
- ✅ Filter dropdowns
- ✅ Search input
- ✅ Back navigation

### Modals
- ✅ PatientDetailModal - Full patient journey details
- ✅ NextBestActionModal - Action logging interface

## Design Principles

1. **Surface problems, collapse success** - Issues are expanded by default, successful items are collapsed
2. **Every issue has an action** - No problem shown without a clear next step
3. **Patient journey is the narrative** - Time flows left to right through stages
4. **Zoom = aggregation** - Day view shows details, Week/Month show summaries
5. **One click to act** - Minimize steps between seeing and doing

## Mock Data

The application includes comprehensive mock data:
- 6 sample patients with various journey states
- Agent activity logs
- Denial records with AI analysis
- Weekly pipeline data
- Monthly metrics and trends

## Technical Stack

- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Charts**: Recharts
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)

## Future Enhancements

Potential features to add:
- Real-time data integration with EHR systems
- Export functionality for reports
- Customizable dashboard layouts
- User role-based views
- Advanced filtering and search
- Automated workflow triggers
- SMS/Email integration
- Analytics export to PDF
- Multi-practice support
- Mobile-responsive optimizations
