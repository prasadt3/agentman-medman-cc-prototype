export type StageStatus = 'completed' | 'failed' | 'in-progress' | 'pending' | 'not-reached';

export interface JourneyStage {
  id: string;
  name: string;
  status: StageStatus;
  timestamp?: string;
  error?: string;
  details?: string;
}

export interface Patient {
  id: string;
  name: string;
  time: string;
  payer: string;
  policyNumber?: string;
  dob?: string;
  phone?: string;
  appointmentType?: string;
  journey: JourneyStage[];
  needsAction: boolean;
  issue?: {
    stage: string;
    message: string;
    action: string;
  };
}

export interface AgentActivity {
  id: string;
  agentType: string;
  timestamp: string;
  status: 'success' | 'failed' | 'warning';
  message: string;
  details?: string;
}

export interface Denial {
  id: string;
  patientName: string;
  dos: string;
  amount: number;
  reason: string;
  reasonCode: string;
  payer: string;
  deadline: string;
  agentAnalysis: string;
}

export type ViewType = 'day' | 'week' | 'month' | 'agent' | 'denials';
export type AgentType = 'eligibility' | 'benefits' | 'prior-auth' | 'confirmation' | 'coding' | 'denial';
