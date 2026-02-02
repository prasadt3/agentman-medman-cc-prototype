import { Patient, ActionIconType } from '@/types';
import { User, ChevronDown, CheckCircle2, Phone, DollarSign, Search, FileText, Clock, Shield } from 'lucide-react';
import JourneyProgress from './JourneyProgress';

// Map iconType to Heroicons (using Lucide equivalents)
function ActionIcon({ iconType, className }: { iconType: ActionIconType; className?: string }) {
  const iconClass = className || "w-5 h-5";
  switch (iconType) {
    case 'phone':
      return <Phone className={iconClass} />;
    case 'currency':
      return <DollarSign className={iconClass} />;
    case 'search':
      return <Search className={iconClass} />;
    case 'document':
      return <FileText className={iconClass} />;
    case 'clock':
      return <Clock className={iconClass} />;
    case 'shield':
      return <Shield className={iconClass} />;
    default:
      return <FileText className={iconClass} />;
  }
}

interface PatientCardProps {
  patient: Patient;
  variant?: 'expanded' | 'compact' | 'issue';
  onPatientClick?: (patient: Patient) => void;
  onActionClick?: (action: any) => void;
}

// Get the most recent agent activity that caused the issue
function getAgentContext(patient: Patient): { agentName: string; needsReview: boolean } | null {
  const latestActivity = patient.agentActivities[0];
  if (!latestActivity) return null;

  return {
    agentName: latestActivity.agentName,
    needsReview: latestActivity.status === 'failed' || latestActivity.status === 'warning'
  };
}

export default function PatientCard({
  patient,
  variant = 'compact',
  onPatientClick,
  onActionClick
}: PatientCardProps) {
  if (variant === 'compact') {
    // Show agent-handled indicator for on-track patients
    const allHandledByAgent = patient.status === 'on-track' && patient.agentActivities.length > 0;

    return (
      <div
        className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow cursor-pointer"
        onClick={() => onPatientClick?.(patient)}
      >
        <div className="flex items-center gap-4">
          <User className="w-5 h-5 text-slate-400" />
          <span className="font-medium text-charcoal-950">{patient.name}</span>
          <span className="text-sm text-charcoal-800">{patient.appointmentTime}</span>
          <span className="text-sm text-slate-400">|</span>
          <span className="text-sm text-charcoal-800">{patient.payer}</span>
          {allHandledByAgent && (
            <>
              <span className="text-sm text-slate-400">|</span>
              <span className="flex items-center gap-1 text-xs text-medical-success">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Handled by agent
              </span>
            </>
          )}
          <div className="flex-1">
            <JourneyProgress stages={patient.journey} variant="compact" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'issue' || variant === 'expanded') {
    const hasIssue = patient.status === 'failed' || patient.status === 'needs-action';
    const isInProgress = patient.status === 'in-progress';
    const agentContext = getAgentContext(patient);

    return (
      <div className="bg-white border-2 border-slate-200 rounded-lg shadow-sm overflow-hidden">
        {/* Header with urgency context */}
        <div className="p-4 bg-agentman-75 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="w-6 h-6 text-charcoal-800" />
              <span
                className="font-semibold text-lg cursor-pointer hover:text-agentman-500 text-charcoal-950 transition-colors"
                onClick={() => onPatientClick?.(patient)}
              >
                {patient.name}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              {/* Urgency: Appointment time prominently displayed */}
              <span className="font-semibold text-charcoal-950">Today @ {patient.appointmentTime}</span>
              <span className="text-slate-400">|</span>
              <span className="text-charcoal-800">{patient.payer}</span>
            </div>
          </div>

          {/* Agent context indicator */}
          {agentContext && (
            <div className="mt-2 flex items-center gap-2">
              {agentContext.needsReview ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded">
                  Needs human review
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs text-medical-success">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {agentContext.agentName} processed
                </span>
              )}
            </div>
          )}
        </div>

        {/* Reason for action - prominently displayed */}
        {hasIssue && patient.currentIssue && (
          <div className="px-4 py-3 bg-red-50 border-b border-red-100">
            <div className="flex items-start gap-2">
              <span className="font-semibold text-medical-error text-sm">Why:</span>
              <div>
                <span className="text-sm font-medium text-medical-error">{patient.currentIssue.message}</span>
                {patient.currentIssue.details && (
                  <span className="text-sm text-charcoal-800"> — {patient.currentIssue.details}</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Journey */}
        <div className="px-4">
          <JourneyProgress stages={patient.journey} variant="full" />
        </div>

        {/* Single Clear Action */}
        {(hasIssue || isInProgress) && (
          <div className="p-4 border-t border-slate-200">
            {hasIssue && patient.nextAction && (
              <div className="space-y-3">
                <div
                  className="bg-white border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                  onClick={() => onActionClick?.({
                    patient,
                    iconType: patient.nextAction.iconType,
                    title: patient.nextAction.title,
                    issue: patient.currentIssue?.details || '',
                    actionType: patient.nextAction.actionType,
                    outcomes: []
                  })}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium text-charcoal-800 uppercase tracking-wide">Fastest resolution</span>
                      <div className="flex items-center gap-2 mt-1">
                        <ActionIcon iconType={patient.nextAction.iconType} className="w-5 h-5 text-charcoal-800" />
                        <span className="font-medium text-charcoal-950">{patient.nextAction.title}</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-charcoal-950 text-white rounded-lg hover:bg-charcoal-900 transition-colors text-sm font-medium">
                      {patient.nextAction.buttonText}
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-4 py-2 text-sm text-agentman-500 hover:text-agentman-600 font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPatientClick?.(patient);
                    }}
                  >
                    View Details
                  </button>
                  <button className="px-4 py-2 text-sm text-charcoal-800 hover:text-charcoal-950 font-medium">
                    Dismiss
                  </button>
                  <button className="px-4 py-2 text-sm text-charcoal-800 hover:text-charcoal-950 font-medium flex items-center gap-1">
                    Snooze <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {isInProgress && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs text-medical-pending font-medium">
                      Agent working
                    </span>
                    <p className="text-sm text-charcoal-950 mt-1">Prior authorization submitted, awaiting payer response</p>
                  </div>
                  <button
                    className="px-4 py-2 text-sm text-agentman-500 hover:text-agentman-600 font-medium"
                    onClick={() => onPatientClick?.(patient)}
                  >
                    View Status
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
}