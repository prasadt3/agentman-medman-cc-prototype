export type StageStatus = 'completed' | 'failed' | 'in-progress' | 'pending' | 'not-reached';

export interface JourneyStage {
  id: string;
  name: string;
  status: StageStatus;
  timestamp?: Date;
  details?: string;
  error?: string;
}

export interface AgentActivity {
  id: string;
  timestamp: Date;
  agentName: string;
  status: 'success' | 'failed' | 'warning';
  message: string;
  details?: string;
  rawResponse?: string;
}

export type ActionIconType = 'phone' | 'currency' | 'search' | 'document' | 'clock' | 'shield';

export interface Patient {
  id: string;
  name: string;
  appointmentTime: string;
  payer: string;
  dob?: string;
  policyNumber?: string;
  appointmentType?: string;
  provider?: string;
  phone?: string;
  status: 'on-track' | 'needs-action' | 'failed' | 'in-progress';
  journey: JourneyStage[];
  agentActivities: AgentActivity[];
  currentIssue?: {
    stage: string;
    message: string;
    details: string;
  };
  nextAction?: {
    iconType: ActionIconType;
    title: string;
    buttonText: string;
    actionType: string;
  };
}

export interface Action {
  patient: Patient;
  iconType: ActionIconType;
  title: string;
  issue: string;
  script?: string;
  outcomes: ActionOutcome[];
  actionType: string;
}

export interface ActionOutcome {
  id: string;
  label: string;
  requiresInput?: boolean;
}

export interface DenialItem {
  id: string;
  patientName: string;
  dateOfService: Date;
  amount: number;
  denialReason: string;
  denialCode: string;
  payer: string;
  deadline: Date;
  agentAnalysis: string;
  claimId: string;
}

export interface WeekdayData {
  day: string;
  date: Date;
  scheduled: number;
  confirmed: number;
  verified: number;
  checkedIn: number;
  completed: number;
  billed: number;
  accepted: number;
  denied: number;
}
