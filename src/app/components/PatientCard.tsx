import { Patient } from '@/types';
import { User, ChevronDown } from 'lucide-react';
import JourneyProgress from './JourneyProgress';

interface PatientCardProps {
  patient: Patient;
  variant?: 'expanded' | 'compact' | 'issue';
  onPatientClick?: (patient: Patient) => void;
  onActionClick?: (action: any) => void;
}

export default function PatientCard({
  patient,
  variant = 'compact',
  onPatientClick,
  onActionClick
}: PatientCardProps) {
  if (variant === 'compact') {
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
          <span className="text-sm text-slate-400">|</span>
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

    return (
      <div className="bg-white border-2 border-slate-200 rounded-lg shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-agentman-75 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-6 h-6 text-charcoal-800" />
            <span
              className="font-semibold text-lg cursor-pointer hover:text-agentman-500 text-charcoal-950 transition-colors"
              onClick={() => onPatientClick?.(patient)}
            >
              {patient.name}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-charcoal-800">
            <span>{patient.appointmentTime}</span>
            <span>|</span>
            <span>{patient.payer}</span>
          </div>
        </div>

        {/* Journey */}
        <div className="px-4">
          <JourneyProgress stages={patient.journey} variant="full" />
        </div>

        {/* Issue/Action Section */}
        {(hasIssue || isInProgress) && (
          <div className="p-4 border-t border-slate-200">
            {hasIssue && patient.nextAction && (
              <div className="space-y-3">
                <div
                  className="bg-white border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                  onClick={() => onActionClick?.({
                    patient,
                    icon: patient.nextAction.icon,
                    title: patient.nextAction.title,
                    issue: patient.currentIssue?.details || '',
                    actionType: patient.nextAction.actionType,
                    outcomes: []
                  })}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{patient.nextAction.icon}</span>
                      <span className="font-medium text-charcoal-950">{patient.nextAction.title}</span>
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
                    View Patient Details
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
              <div className="flex justify-start">
                <button
                  className="px-4 py-2 text-sm text-agentman-500 hover:text-agentman-600 font-medium"
                  onClick={() => onPatientClick?.(patient)}
                >
                  View Prior Auth Status
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
}