import { Patient, AgentActivity, Denial } from '@/app/types/medman';

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Maria Garcia',
    time: '2:30 PM',
    payer: 'Aetna PPO',
    policyNumber: 'AET-9283746',
    dob: '04/15/1978',
    phone: '(555) 123-4567',
    appointmentType: 'Annual Physical',
    needsAction: true,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 28, 9:14 AM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 29, 2:30 PM' },
      { id: 's3', name: 'Verified', status: 'failed', timestamp: 'Jan 30, 8:00 AM', error: 'Eligibility Failed', details: 'Policy terminated as of 01/15/2026' },
      { id: 's4', name: 'Checked-in', status: 'not-reached' },
      { id: 's5', name: 'Completed', status: 'not-reached' },
    ],
    issue: {
      stage: 'Verified',
      message: 'Policy terminated as of 01/15/2026',
      action: 'Call Patient to Verify Insurance',
    },
  },
  {
    id: '2',
    name: 'James Lee',
    time: '3:00 PM',
    payer: 'BCBS',
    policyNumber: 'BCBS-4782934',
    dob: '08/22/1985',
    phone: '(555) 234-5678',
    appointmentType: 'Follow-up',
    needsAction: false,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 28, 10:00 AM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 29, 3:00 PM' },
      { id: 's3', name: 'Verified', status: 'completed', timestamp: 'Jan 30, 9:00 AM' },
      { id: 's4', name: 'Checked-in', status: 'not-reached' },
      { id: 's5', name: 'Completed', status: 'not-reached' },
    ],
  },
  {
    id: '3',
    name: 'Robert Chen',
    time: '4:00 PM',
    payer: 'United',
    policyNumber: 'UHC-8374652',
    dob: '03/10/1972',
    phone: '(555) 345-6789',
    appointmentType: 'MRI Consultation',
    needsAction: false,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 27, 2:00 PM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 28, 4:00 PM' },
      { id: 's3', name: 'Verified', status: 'completed', timestamp: 'Jan 29, 10:00 AM' },
      { id: 's4', name: 'Prior Auth', status: 'in-progress', details: 'MRI - Submitted, Waiting...' },
      { id: 's5', name: 'Checked-in', status: 'not-reached' },
    ],
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    time: '10:00 AM',
    payer: 'Cigna',
    policyNumber: 'CGN-2938475',
    dob: '12/05/1990',
    phone: '(555) 456-7890',
    appointmentType: 'Consultation',
    needsAction: true,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 26, 11:00 AM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 27, 10:00 AM' },
      { id: 's3', name: 'Verified', status: 'completed', timestamp: 'Jan 28, 8:30 AM', details: 'Coverage active but deductible not met ($1,200 remaining)' },
      { id: 's4', name: 'Checked-in', status: 'not-reached' },
      { id: 's5', name: 'Completed', status: 'not-reached' },
    ],
    issue: {
      stage: 'Verified',
      message: 'High deductible - $1,200 remaining',
      action: 'Set Collection Amount',
    },
  },
  {
    id: '5',
    name: 'Thomas Wright',
    time: '11:00 AM',
    payer: 'Medicare',
    policyNumber: 'MCR-8475632',
    dob: '06/18/1955',
    phone: '(555) 567-8901',
    appointmentType: 'Routine Checkup',
    needsAction: true,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 28, 1:00 PM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 29, 11:00 AM' },
      { id: 's3', name: 'Verified', status: 'failed', timestamp: 'Jan 30, 9:30 AM', error: 'Member ID not found' },
      { id: 's4', name: 'Checked-in', status: 'not-reached' },
      { id: 's5', name: 'Completed', status: 'not-reached' },
    ],
    issue: {
      stage: 'Verified',
      message: 'Member ID not found',
      action: 'Verify Member ID',
    },
  },
  {
    id: '6',
    name: 'Lisa Park',
    time: '1:00 PM',
    payer: 'Aetna',
    policyNumber: 'AET-5647382',
    dob: '09/25/1982',
    phone: '(555) 678-9012',
    appointmentType: 'Physical Therapy',
    needsAction: false,
    journey: [
      { id: 's1', name: 'Scheduled', status: 'completed', timestamp: 'Jan 29, 3:00 PM' },
      { id: 's2', name: 'Confirmed', status: 'completed', timestamp: 'Jan 30, 1:00 PM' },
      { id: 's3', name: 'Verified', status: 'completed', timestamp: 'Jan 31, 8:00 AM' },
      { id: 's4', name: 'Checked-in', status: 'not-reached' },
      { id: 's5', name: 'Completed', status: 'not-reached' },
    ],
  },
];

export const mockAgentActivities: AgentActivity[] = [
  {
    id: 'a1',
    agentType: 'Eligibility Agent',
    timestamp: 'Jan 30, 8:00 AM',
    status: 'failed',
    message: 'Check Failed: Policy terminated as of 01/15/2026',
    details: 'Payer Response: "Member not found in active policies"',
  },
  {
    id: 'a2',
    agentType: 'Confirmation Agent',
    timestamp: 'Jan 29, 2:30 PM',
    status: 'success',
    message: 'Patient confirmed via SMS',
    details: 'Response: "Yes" received at 2:45 PM',
  },
  {
    id: 'a3',
    agentType: 'Scheduling Agent',
    timestamp: 'Jan 28, 9:14 AM',
    status: 'success',
    message: 'Appointment synced from EHR',
    details: 'Provider: Dr. Gangupantula | Type: Annual Physical',
  },
];

export const mockDenials: Denial[] = [
  {
    id: 'd1',
    patientName: 'Robert Chen',
    dos: 'Jan 15',
    amount: 420,
    reason: 'Prior auth not on file',
    reasonCode: 'CO-197',
    payer: 'United Healthcare',
    deadline: 'Feb 10',
    agentAnalysis: 'Prior auth PA-29384 was approved on Jan 10. Attach to appeal with auth reference number.',
  },
  {
    id: 'd2',
    patientName: 'Lisa Park',
    dos: 'Jan 18',
    amount: 820,
    reason: 'Medical necessity not established',
    reasonCode: 'CO-50',
    payer: 'Aetna',
    deadline: 'Feb 12',
    agentAnalysis: 'Documentation supports medical necessity. Recommend appeal with clinical notes from encounter.',
  },
];

// Weekly data for rollup view
export const weeklyData = [
  { day: 'Mon 2/3', scheduled: 24, confirmed: 22, verified: 20, checkedIn: 19, completed: 19, billed: 18, accepted: 16, denied: 2 },
  { day: 'Tue 2/4', scheduled: 28, confirmed: 26, verified: 25, checkedIn: 24, completed: 24, billed: 22, accepted: 0, denied: 0 },
  { day: 'Wed 2/5', scheduled: 22, confirmed: 20, verified: 18, checkedIn: 0, completed: 0, billed: 0, accepted: 0, denied: 0 },
  { day: 'Thu 2/6', scheduled: 26, confirmed: 24, verified: 0, checkedIn: 0, completed: 0, billed: 0, accepted: 0, denied: 0 },
  { day: 'Fri 2/7', scheduled: 24, confirmed: 0, verified: 0, checkedIn: 0, completed: 0, billed: 0, accepted: 0, denied: 0 },
];

// Monthly chart data
export const monthlyVolumeData = [
  { week: 'W1', patients: 124 },
  { week: 'W2', patients: 138 },
  { week: 'W3', patients: 126 },
  { week: 'W4', patients: 124 },
];

export const verificationTrendData = [
  { week: 'W1', rate: 92 },
  { week: 'W2', rate: 95 },
  { week: 'W3', rate: 93 },
  { week: 'W4', rate: 96 },
];

export const denialReasonsData = [
  { name: 'Prior Auth', value: 42 },
  { name: 'Coding', value: 25 },
  { name: 'Eligibility', value: 18 },
  { name: 'Other', value: 15 },
];
