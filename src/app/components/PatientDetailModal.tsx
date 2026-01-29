import { X, User, ChevronDown } from 'lucide-react';
import { Patient, Action } from '@/types';
import JourneyProgress from './JourneyProgress';

interface PatientDetailModalProps {
  patient: Patient;
  onClose: () => void;
  onActionClick: (action: Action) => void;
}

export default function PatientDetailModal({
  patient,
  onClose,
  onActionClick
}: PatientDetailModalProps) {
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-agentman-50">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-agentman-500 hover:text-agentman-600 font-medium transition-colors"
          >
            ← Back to Feed
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-charcoal-800" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Patient Header */}
          <div className="bg-agentman-75 border border-slate-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-agentman-150 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-agentman-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-charcoal-950 mb-2">{patient.name}</h2>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  <div>
                    <span className="text-charcoal-800">DOB:</span>{' '}
                    <span className="font-medium text-charcoal-950">{patient.dob}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-800">Appointment:</span>{' '}
                    <span className="font-medium text-charcoal-950">{patient.appointmentTime}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-800">Insurance:</span>{' '}
                    <span className="font-medium text-charcoal-950">{patient.payer}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-800">Type:</span>{' '}
                    <span className="font-medium text-charcoal-950">{patient.appointmentType}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-charcoal-800">Policy #:</span>{' '}
                    <span className="font-medium text-charcoal-950">{patient.policyNumber}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Journey Progress */}
          <div>
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Journey Progress</h3>
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <JourneyProgress stages={patient.journey} variant="full" />
            </div>
          </div>

          {/* Agent Activity Log */}
          <div>
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Agent Activity Log</h3>
            <div className="space-y-3">
              {patient.agentActivities.map(activity => (
                <div
                  key={activity.id}
                  className={`border rounded-lg p-4 bg-white ${
                    activity.status === 'failed'
                      ? 'border-l-4 border-l-medical-error border-slate-200'
                      : activity.status === 'warning'
                      ? 'border-l-4 border-l-medical-warning border-slate-200'
                      : 'border-l-4 border-l-medical-success border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-sm text-charcoal-800">
                        {formatTimestamp(activity.timestamp)}
                      </span>
                      {' - '}
                      <span className="font-medium text-charcoal-950">{activity.agentName}</span>
                    </div>
                    <span className={`text-sm font-medium ${
                      activity.status === 'failed' ? 'text-medical-error' :
                      activity.status === 'warning' ? 'text-medical-warning' : 'text-medical-success'
                    }`}>
                      {activity.status === 'failed' ? '✕' : activity.status === 'warning' ? '!' : '✓'}
                    </span>
                  </div>
                  <div className="font-medium mb-1 text-charcoal-950">{activity.message}</div>
                  {activity.details && (
                    <div className="text-sm text-charcoal-800">{activity.details}</div>
                  )}
                  {activity.rawResponse && (
                    <button className="mt-2 text-sm text-agentman-500 hover:text-agentman-600 font-medium">
                      View Raw Response
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Next Best Action */}
          {patient.nextAction && (
            <div>
              <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Next Best Action</h3>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{patient.nextAction.icon}</span>
                  <span className="text-lg font-medium text-charcoal-950">
                    {patient.nextAction.title}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => onActionClick({
                      patient,
                      icon: patient.nextAction!.icon,
                      title: patient.nextAction!.title,
                      issue: patient.currentIssue?.details || '',
                      actionType: patient.nextAction!.actionType,
                      outcomes: []
                    })}
                    className="px-6 py-3 bg-agentman-500 text-white rounded-lg hover:bg-agentman-600 transition-colors font-medium"
                  >
                    {patient.nextAction.buttonText}
                  </button>
                  <button className="px-6 py-3 border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors font-medium text-charcoal-950">
                    Send SMS Request
                  </button>
                  <button className="px-6 py-3 border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors font-medium text-charcoal-950">
                    Mark Resolved
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}