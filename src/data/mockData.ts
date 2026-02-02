import { Patient, DenialItem, WeekdayData } from '@/types';

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Maria Garcia',
    appointmentTime: '2:30 PM',
    payer: 'Aetna PPO',
    dob: '04/15/1978',
    policyNumber: 'AET-9283746',
    appointmentType: 'Annual Physical',
    provider: 'Dr. Gangupantula',
    phone: '(555) 123-4567',
    status: 'failed',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed', timestamp: new Date(2026, 0, 28, 9, 14) },
      { id: '2', name: 'Confirmed', status: 'completed', timestamp: new Date(2026, 0, 29, 14, 30) },
      { id: '3', name: 'Verified', status: 'failed', timestamp: new Date(2026, 0, 30, 8, 0), error: 'Eligibility Failed', details: 'Policy terminated as of 01/15/2026' },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: [
      {
        id: '1',
        timestamp: new Date(2026, 0, 30, 8, 0),
        agentName: 'Eligibility Agent',
        status: 'failed',
        message: 'Check Failed: Policy terminated as of 01/15/2026',
        details: 'Payer Response: "Member not found in active policies"',
        rawResponse: '{"status": "inactive", "termination_date": "2026-01-15", "reason": "member_terminated"}'
      },
      {
        id: '2',
        timestamp: new Date(2026, 0, 29, 14, 30),
        agentName: 'Confirmation Agent',
        status: 'success',
        message: 'Patient confirmed via SMS',
        details: 'Response: "Yes" received at 2:45 PM'
      },
      {
        id: '3',
        timestamp: new Date(2026, 0, 28, 9, 14),
        agentName: 'Scheduling Agent',
        status: 'success',
        message: 'Appointment synced from EHR',
        details: 'Provider: Dr. Gangupantula | Type: Annual Physical'
      }
    ],
    currentIssue: {
      stage: 'Verified',
      message: 'Eligibility Failed',
      details: 'Policy terminated as of 01/15/2026'
    },
    nextAction: {
      iconType: 'phone',
      title: 'Call Patient to Verify Insurance',
      buttonText: 'Start Call Log',
      actionType: 'call'
    }
  },
  {
    id: '2',
    name: 'James Lee',
    appointmentTime: '3:00 PM',
    payer: 'BCBS',
    dob: '08/22/1985',
    policyNumber: 'BCBS-4829374',
    appointmentType: 'Follow-up',
    provider: 'Dr. Gangupantula',
    phone: '(555) 234-5678',
    status: 'on-track',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed', timestamp: new Date(2026, 0, 27, 10, 0) },
      { id: '2', name: 'Confirmed', status: 'completed', timestamp: new Date(2026, 0, 29, 16, 0) },
      { id: '3', name: 'Verified', status: 'completed', timestamp: new Date(2026, 0, 30, 9, 0) },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: [
      {
        id: '1',
        timestamp: new Date(2026, 0, 30, 9, 0),
        agentName: 'Eligibility Agent',
        status: 'success',
        message: 'Eligibility verified successfully',
        details: 'Coverage active, copay: $25'
      },
      {
        id: '2',
        timestamp: new Date(2026, 0, 29, 16, 0),
        agentName: 'Confirmation Agent',
        status: 'success',
        message: 'Patient confirmed via phone',
      },
      {
        id: '3',
        timestamp: new Date(2026, 0, 27, 10, 0),
        agentName: 'Scheduling Agent',
        status: 'success',
        message: 'Appointment synced from EHR',
      }
    ]
  },
  {
    id: '3',
    name: 'Robert Chen',
    appointmentTime: '4:00 PM',
    payer: 'United',
    dob: '03/10/1972',
    policyNumber: 'UHC-8374929',
    appointmentType: 'MRI Consultation',
    provider: 'Dr. Gangupantula',
    phone: '(555) 345-6789',
    status: 'in-progress',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed', timestamp: new Date(2026, 0, 26, 14, 0) },
      { id: '2', name: 'Confirmed', status: 'completed', timestamp: new Date(2026, 0, 28, 10, 0) },
      { id: '3', name: 'Verified', status: 'completed', timestamp: new Date(2026, 0, 29, 11, 0) },
      { id: '4', name: 'Prior Auth', status: 'in-progress', timestamp: new Date(2026, 0, 30, 7, 0), details: 'MRI - Submitted - Waiting...' },
      { id: '5', name: 'Checked-in', status: 'not-reached' },
    ],
    agentActivities: [
      {
        id: '1',
        timestamp: new Date(2026, 0, 30, 7, 0),
        agentName: 'Prior Auth Agent',
        status: 'warning',
        message: 'Prior authorization submitted for MRI',
        details: 'Auth #PA-82947, Status: Pending review'
      },
      {
        id: '2',
        timestamp: new Date(2026, 0, 29, 11, 0),
        agentName: 'Eligibility Agent',
        status: 'success',
        message: 'Eligibility verified, prior auth required',
      },
    ]
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    appointmentTime: '10:00 AM',
    payer: 'Cigna',
    dob: '11/05/1990',
    policyNumber: 'CGN-5729384',
    appointmentType: 'Wellness Visit',
    provider: 'Dr. Gangupantula',
    phone: '(555) 456-7890',
    status: 'needs-action',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed', timestamp: new Date(2026, 0, 25, 15, 0) },
      { id: '2', name: 'Confirmed', status: 'completed', timestamp: new Date(2026, 0, 28, 9, 0) },
      { id: '3', name: 'Verified', status: 'completed', timestamp: new Date(2026, 0, 29, 14, 0), details: 'Coverage active but deductible not met' },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: [
      {
        id: '1',
        timestamp: new Date(2026, 0, 29, 14, 0),
        agentName: 'Benefits Agent',
        status: 'warning',
        message: 'Coverage active but deductible not met',
        details: 'Remaining deductible: $1,200'
      },
    ],
    nextAction: {
      iconType: 'currency',
      title: 'Set Collection Amount',
      buttonText: 'Set Amount',
      actionType: 'collection'
    }
  },
  {
    id: '5',
    name: 'Thomas Wright',
    appointmentTime: '11:00 AM',
    payer: 'Medicare',
    dob: '06/18/1955',
    policyNumber: 'MED-3948572',
    appointmentType: 'Checkup',
    provider: 'Dr. Gangupantula',
    phone: '(555) 567-8901',
    status: 'failed',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed', timestamp: new Date(2026, 0, 24, 11, 0) },
      { id: '2', name: 'Confirmed', status: 'completed', timestamp: new Date(2026, 0, 27, 13, 0) },
      { id: '3', name: 'Verified', status: 'failed', timestamp: new Date(2026, 0, 29, 15, 0), error: 'Member ID not found' },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: [
      {
        id: '1',
        timestamp: new Date(2026, 0, 29, 15, 0),
        agentName: 'Eligibility Agent',
        status: 'failed',
        message: 'Member ID not found',
        details: 'Medicare returned no active coverage for provided ID'
      },
    ],
    currentIssue: {
      stage: 'Verified',
      message: 'Member ID not found',
      details: 'Medicare returned no active coverage'
    },
    nextAction: {
      iconType: 'search',
      title: 'Verify Member ID',
      buttonText: 'Check ID',
      actionType: 'verify'
    }
  },
  {
    id: '6',
    name: 'Emily Davis',
    appointmentTime: '9:00 AM',
    payer: 'Anthem',
    status: 'on-track',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed' },
      { id: '2', name: 'Confirmed', status: 'completed' },
      { id: '3', name: 'Verified', status: 'completed' },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: []
  },
  {
    id: '7',
    name: 'Michael Brown',
    appointmentTime: '9:30 AM',
    payer: 'Humana',
    status: 'on-track',
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed' },
      { id: '2', name: 'Confirmed', status: 'completed' },
      { id: '3', name: 'Verified', status: 'completed' },
      { id: '4', name: 'Checked-in', status: 'not-reached' },
      { id: '5', name: 'Completed', status: 'not-reached' },
    ],
    agentActivities: []
  },
  // Add more on-track patients for realistic data
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `${i + 8}`,
    name: `Patient ${i + 8}`,
    appointmentTime: `${9 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'} ${i < 6 ? 'AM' : 'PM'}`,
    payer: ['BCBS', 'Aetna', 'United', 'Cigna'][i % 4],
    status: 'on-track' as const,
    journey: [
      { id: '1', name: 'Scheduled', status: 'completed' as const },
      { id: '2', name: 'Confirmed', status: 'completed' as const },
      { id: '3', name: 'Verified', status: 'completed' as const },
      { id: '4', name: 'Checked-in', status: 'not-reached' as const },
      { id: '5', name: 'Completed', status: 'not-reached' as const },
    ],
    agentActivities: []
  }))
];

export const mockDenials: DenialItem[] = [
  {
    id: '1',
    patientName: 'Robert Chen',
    dateOfService: new Date(2026, 0, 15),
    amount: 420,
    denialReason: 'Prior auth not on file',
    denialCode: 'CO-197',
    payer: 'United Healthcare',
    deadline: new Date(2026, 1, 10),
    agentAnalysis: 'Prior auth PA-29384 was approved on Jan 10. Attach to appeal with auth reference number.',
    claimId: 'CLM-8392847'
  },
  {
    id: '2',
    patientName: 'Lisa Park',
    dateOfService: new Date(2026, 0, 18),
    amount: 820,
    denialReason: 'Medical necessity not established',
    denialCode: 'CO-50',
    payer: 'Aetna',
    deadline: new Date(2026, 1, 12),
    agentAnalysis: 'Documentation supports medical necessity. Recommend appeal with clinical notes from encounter.',
    claimId: 'CLM-8392848'
  },
  {
    id: '3',
    patientName: 'David Wilson',
    dateOfService: new Date(2026, 0, 20),
    amount: 650,
    denialReason: 'Incorrect coding',
    denialCode: 'CO-4',
    payer: 'BCBS',
    deadline: new Date(2026, 1, 15),
    agentAnalysis: 'CPT code 99214 should be 99213 based on documentation. Recommend corrected claim submission.',
    claimId: 'CLM-8392849'
  }
];

export const mockWeeklyData: WeekdayData[] = [
  {
    day: 'Mon 2/3',
    date: new Date(2026, 1, 3),
    scheduled: 24,
    confirmed: 22,
    verified: 20,
    checkedIn: 19,
    completed: 19,
    billed: 18,
    accepted: 16,
    denied: 2
  },
  {
    day: 'Tue 2/4',
    date: new Date(2026, 1, 4),
    scheduled: 28,
    confirmed: 26,
    verified: 25,
    checkedIn: 24,
    completed: 24,
    billed: 22,
    accepted: 0,
    denied: 0
  },
  {
    day: 'Wed 2/5',
    date: new Date(2026, 1, 5),
    scheduled: 22,
    confirmed: 20,
    verified: 18,
    checkedIn: 0,
    completed: 0,
    billed: 0,
    accepted: 0,
    denied: 0
  },
  {
    day: 'Thu 2/6',
    date: new Date(2026, 1, 6),
    scheduled: 26,
    confirmed: 24,
    verified: 0,
    checkedIn: 0,
    completed: 0,
    billed: 0,
    accepted: 0,
    denied: 0
  },
  {
    day: 'Fri 2/7',
    date: new Date(2026, 1, 7),
    scheduled: 24,
    confirmed: 0,
    verified: 0,
    checkedIn: 0,
    completed: 0,
    billed: 0,
    accepted: 0,
    denied: 0
  }
];
