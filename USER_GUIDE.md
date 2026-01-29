# Medman Command Center - User Guide

## Getting Started

The Medman Command Center is your real-time hub for monitoring patient flow and managing revenue cycle operations. Upon opening, you'll land on the **Daily Command Center** view.

## Navigation

### Top Bar Navigation
- **Medman Command Center** - Main header
- **Agent View** button - Jump to agent-specific activity feeds
- **Denials** button - Access denial management and appeals
- **Day | Week | Month** tabs - Switch between time-based views

## Views Overview

### 1. Daily View (Default)
**What you see:**
- Summary cards showing today's key metrics
- Two main sections: "NEEDS ACTION" and "ON TRACK"
- Each patient card shows their journey progress

**Quick Actions:**
- Click any summary stat to filter patients
- Check "Needs Action Only" to focus on problems
- Click patient names to see full details
- Click "Start Action" on issues to log your work

**Color Coding:**
- 🟢 Green = Completed/Verified
- 🔴 Red = Failed/Issue
- 🟡 Amber = Warning/Review Needed
- 🔵 Blue = In Progress
- ⚪ Gray = Not Yet Reached

### 2. Weekly View
**Purpose:** Week-at-a-glance performance

**What you see:**
- Summary metrics for the entire week
- Pipeline flow table showing progression
- Unresolved issues breakdown

**How to use:**
- Navigate weeks with arrow buttons
- Click any cell in the pipeline table to drill down
- Review unresolved issues by category
- Click "View All" to see specific problems

**Understanding the Table:**
- Green cells = Good flow
- Amber cells = Pending
- Red cells = Denials
- "--" = Future stage (not yet reached)

### 3. Monthly View
**Purpose:** Trend analysis and leadership insights

**What you see:**
- Key metrics with trend indicators (↑/↓)
- Four interactive charts
- Outstanding items requiring attention

**Charts Explained:**
1. **Patient Volume** - Bar chart showing weekly patient counts
2. **Verification Rate** - Line chart tracking success rates vs target
3. **Denial Reasons** - Pie chart breaking down why denials occur
4. **Collection Rate** - Gauge showing current vs target (90%)

### 4. Agent View
**Access:** Click "Agent View" button

**What you see:**
- Results from a specific agent (e.g., Eligibility Agent)
- Three sections: Failed, Needs Review, Passed
- Each result shows the agent's findings

**Quick Actions:**
- Take immediate action on failed checks
- Review warnings before they become problems
- Expand passed items to verify everything is correct

### 5. Denials View
**Access:** Click "Denials" button

**What you see:**
- Active denials sorted by deadline urgency
- AI agent analysis for each denial
- Recommended next steps

**Color Coding:**
- Red border = Urgent (≤3 days to deadline)
- Amber border = Important (4-7 days)

**Actions Available:**
- Generate Appeal Letter - AI creates draft
- View Claim - See full claim details
- Mark Write-Off - Remove from active queue

## Interactive Features

### Patient Detail Modal
**How to open:** Click patient name or "View Patient Details"

**What you'll see:**
- Complete patient demographics
- Full journey timeline with all stages
- Agent activity log (what happened and when)
- Next Best Action recommendations

**From here you can:**
- Start call logging
- Send SMS requests
- Mark issues as resolved
- View raw agent responses

### Next Best Action Modal
**How to open:** Click "Start Action" or action buttons

**What it provides:**
- Patient contact info
- Issue summary
- Suggested call script
- Outcome logging options

**Outcome Options:**
- New insurance provided (with input field)
- Will call back with info
- Wants to self-pay
- Voicemail left
- No answer - will retry
- Wrong number
- Patient wants to cancel

**To complete:**
1. Select an outcome
2. Enter any additional notes
3. Click "Save & Complete"
4. Success toast confirms action logged

## Workflow Examples

### Managing a Failed Verification
1. Open Daily View
2. See patient in "NEEDS ACTION" section (expanded by default)
3. Review the issue: "Policy terminated"
4. Click "Start Action"
5. Read suggested script
6. Make the call
7. Log outcome (e.g., "New insurance provided")
8. Add notes about new policy details
9. Save & Complete
10. Patient moves out of action queue

### Handling an Urgent Denial
1. Click "Denials" button
2. See denial with red border (deadline in 3 days)
3. Review AI agent analysis
4. Click "Generate Appeal Letter"
5. AI creates draft with supporting details
6. Review and send appeal
7. Mark as resolved or track progress

### Weekly Review (Practice Manager)
1. Switch to "Week" tab
2. Review total volume and pass rates
3. Check pipeline table for bottlenecks
4. Click cells showing issues to drill down
5. Address unresolved items by category
6. Track trends week-over-week

### Monthly Analysis (Leadership)
1. Switch to "Month" tab
2. Review trend indicators (↑/↓)
3. Analyze charts for patterns
4. Check denial reasons breakdown
5. Review outstanding items table
6. Plan improvements based on data

## Tips & Best Practices

### Daily Operations
- ✅ Start each day in Daily View
- ✅ Address "NEEDS ACTION" items first
- ✅ Use filters to focus on specific payers or stages
- ✅ Log all patient interactions immediately
- ✅ Check "On Track" section at end of day

### Using Filters
- Use "Needs Action Only" checkbox for focused work sessions
- Filter by payer when working insurance-specific issues
- Filter by stage to batch similar tasks
- Use search to quickly find specific patients

### Action Logging
- Always log call outcomes, even if no answer
- Include detailed notes for follow-up
- Use consistent outcome options for reporting
- Complete actions immediately while details are fresh

### Team Collaboration
- Morning huddle: Review Daily View together
- Discuss "NEEDS ACTION" priority
- Weekly meeting: Use Weekly View for trends
- Monthly review: Use charts to identify improvement areas

## Troubleshooting

### "I don't see my patient"
- Check date selector (may be wrong day)
- Check filters (may be filtered out)
- Use search bar to find by name
- Verify they're scheduled for today

### "The numbers don't match"
- Summary stats reflect current day only
- Some patients may be in multiple categories
- Filters affect displayed counts
- Refresh view to get latest data

### "Action didn't save"
- Ensure you selected an outcome
- Check that required fields are filled
- Wait for success toast before closing modal
- Contact support if issue persists

## Keyboard Shortcuts (Future Enhancement)
- `D` - Daily View
- `W` - Weekly View
- `M` - Monthly View
- `A` - Agent View
- `/` - Focus search
- `Esc` - Close modal

## Support

For technical support or feature requests, contact your system administrator or the Medman support team.

---

**Remember:** The goal is to surface problems and provide clear next actions. Focus on the "NEEDS ACTION" section and work through it systematically. Success will automatically aggregate - you only need to act on exceptions.
