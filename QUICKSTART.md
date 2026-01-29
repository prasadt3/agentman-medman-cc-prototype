# Medman Command Center - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### What You're Looking At

The Medman Command Center is now ready to use! Here's what you'll see when you open the application:

### Main Screen Layout

```
┌─────────────────────────────────────────────────────────┐
│  Medman Command Center                 [Agent] [Denials]│
│  Real-time operational hub...                           │
│  [Day] [Week] [Month]                                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Date: Mon, Feb 3, 2026                                 │
│                                                         │
│  ┏━━━━━━━┓ ┏━━━━━━━┓ ┏━━━━━━━┓ ┏━━━━━━━┓ ┏━━━━━━━┓   │
│  ┃  10   ┃ ┃   10  ┃ ┃   7   ┃ ┃   3   ┃ ┃   2   ┃   │
│  ┃Sched. ┃ ┃Confirm┃ ┃Verify ┃ ┃⚠️Action┃ ┃🔴Failed┃   │
│  ┗━━━━━━━┛ ┗━━━━━━━┛ ┗━━━━━━━┛ ┗━━━━━━━┛ ┗━━━━━━━┛   │
│                                                         │
│  NEEDS ACTION (3) ▼                                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │ 👤 Maria Garcia - Policy terminated              │  │
│  │ [Start Action]                                   │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ON TRACK (7) ▶                                         │
│  7 patients progressing normally                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Your First 3 Actions

### 1. Review Today's Problems (30 seconds)
1. Look at the "NEEDS ACTION" section (already expanded)
2. You'll see 3 patients with issues:
   - Maria Garcia: Policy terminated
   - Sarah Johnson: High deductible
   - Thomas Wright: Member ID not found

### 2. Take Action on an Issue (2 minutes)
1. Click **"Start Action"** on Maria Garcia's card
2. A modal opens with:
   - Patient phone number: (555) 123-4567
   - Issue: Policy terminated
   - Suggested script to read
3. Make the call (or simulate)
4. Select outcome: "Reached - New insurance provided"
5. Type new insurance info
6. Click **"Save & Complete"**
7. See success toast notification!

### 3. View Patient Journey (1 minute)
1. Click on "Maria Garcia" (patient name)
2. Patient Detail Modal opens showing:
   - Full patient info (DOB, phone, policy)
   - Complete journey timeline
   - Agent activity log
   - Next best actions
3. Click **"X"** to close

---

## 🎨 Understanding the Colors

Look for these visual cues:

- 🟢 **Green** = Good! Completed successfully
- 🔴 **Red** = Problem! Needs immediate attention
- 🟡 **Yellow** = Warning! Review recommended
- 🔵 **Blue** = Working! In progress
- ⚪ **Gray** = Future! Not reached yet

---

## 🔄 Switching Views

### Try the Week View (30 seconds)
1. Click **"Week"** tab at top
2. See the pipeline table showing patient flow
3. Green cells = good, Red = denials, "--" = future
4. Notice unresolved issues at bottom

### Try the Month View (30 seconds)
1. Click **"Month"** tab
2. See 4 charts:
   - Patient volume bars
   - Verification rate line
   - Denial reasons pie
   - Collection rate gauge
3. Review key metrics at top with trend arrows

---

## 🤖 Special Views

### Agent View
1. Click **"Agent View"** button (top right)
2. See eligibility agent results:
   - 2 Failed checks
   - 2 Needs Review
   - 20 Passed
3. Click **"Back to Command Center"** to return

### Denials View
1. Click **"Denials"** button (top right)
2. See urgent denials sorted by deadline
3. Red border = 3 days or less!
4. Each has AI agent analysis
5. Click **"Generate Appeal Letter"** (future: creates draft)

---

## 💡 Pro Tips

### For Front Desk Staff
- Start each day with Daily View
- Work through "NEEDS ACTION" first thing
- Use filters to focus on specific insurers
- Log every patient interaction immediately

### For Billing Coordinators
- Check Denials view every Monday
- Watch for red borders (urgent deadlines)
- Use AI analysis to speed up appeals
- Track success rate in Month view

### For Practice Managers
- Start week with Weekly View
- Review trends in Monthly View
- Monitor unresolved issues
- Use data for team meetings

---

## 📋 Sample Data Included

The application comes with realistic mock data:

- **10 patients** for today
- **3 need action** (issues to resolve)
- **7 on track** (progressing normally)
- **2 denials** to manage
- **5 days** of weekly data
- **4 weeks** of monthly trends

---

## 🔍 Quick Reference

### Keyboard Shortcuts
- Click patient name = Open details
- Click stat card = Filter view
- Click "Start Action" = Log work
- Click back arrow = Return to previous view

### Common Actions
```
Need to call patient?
→ Click "Start Action" → Select outcome → Log notes → Save

Need patient details?
→ Click patient name → Review journey → Close

Need to filter?
→ Click stat card or use dropdowns

Need different time period?
→ Use Day/Week/Month tabs
```

---

## 🎓 Learning Path

### Day 1: Basics (15 minutes)
- [x] Understand the color system
- [x] Navigate between views
- [x] Log your first action
- [x] View patient details

### Day 2: Daily Operations (30 minutes)
- [ ] Work through all action items
- [ ] Use filters effectively
- [ ] Track verification rates
- [ ] Review on-track patients

### Day 3: Weekly Review (20 minutes)
- [ ] Analyze pipeline flow
- [ ] Identify bottlenecks
- [ ] Review unresolved issues
- [ ] Plan improvements

### Week 2: Advanced (1 hour)
- [ ] Master agent view
- [ ] Handle denials workflow
- [ ] Analyze monthly trends
- [ ] Optimize your process

---

## 🆘 Quick Troubleshooting

### "I don't see any patients"
- Check the date (may be looking at wrong day)
- Clear any active filters
- Click "Day" tab to reset view

### "Colors don't make sense"
- 🟢 Green = already completed
- 🔴 Red = failed/problem
- ⚪ Gray = hasn't happened yet
- See color guide above

### "Modal won't close"
- Click the "X" in top right
- Or click outside the modal
- Save your work first!

### "Action didn't save"
- Make sure you selected an outcome (radio button)
- Required fields must be filled
- Look for success toast message

---

## 📞 Need Help?

### Documentation
- Full features: See `MEDMAN_FEATURES.md`
- Detailed guide: See `USER_GUIDE.md`
- Technical info: See `PROJECT_SUMMARY.md`

### Support
- Ask your practice manager
- Check the user guide
- Review this quick start again

---

## ✅ Success Checklist

After 5 minutes, you should be able to:

- ✅ Understand what each color means
- ✅ See which patients need action
- ✅ Log an action or call outcome
- ✅ View patient journey details
- ✅ Switch between Day/Week/Month views
- ✅ Navigate to Agent and Denials views

---

## 🎉 You're Ready!

That's it! You now know enough to start using Medman Command Center effectively. 

**Remember:** 
- Focus on red items first (problems)
- Green items take care of themselves
- Log everything as you go
- Use the right view for the task

**Next Steps:**
1. Work through today's action items
2. Explore the weekly view
3. Check monthly trends
4. Read full user guide when you have time

---

**Welcome to more efficient healthcare operations!** 🏥✨
