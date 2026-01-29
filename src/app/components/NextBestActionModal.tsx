import { useState } from 'react';
import { X } from 'lucide-react';
import { Action } from '@/types';

interface NextBestActionModalProps {
  action: Action;
  onClose: () => void;
}

export default function NextBestActionModal({ action, onClose }: NextBestActionModalProps) {
  const [selectedOutcome, setSelectedOutcome] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [newInsurance, setNewInsurance] = useState('');

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSave = () => {
    // Handle save logic
    console.log({ selectedOutcome, notes, newInsurance });
    onClose();
  };

  // Default outcomes for call actions
  const callOutcomes = [
    { id: 'reached-new-insurance', label: 'Reached - New insurance provided', requiresInput: true },
    { id: 'reached-callback', label: 'Reached - Will call back with info', requiresInput: false },
    { id: 'reached-self-pay', label: 'Reached - Wants to self-pay', requiresInput: false },
    { id: 'voicemail', label: 'Voicemail left', requiresInput: false },
    { id: 'no-answer', label: 'No answer - will retry', requiresInput: false },
    { id: 'wrong-number', label: 'Wrong number', requiresInput: false },
    { id: 'cancel', label: 'Patient wants to cancel appointment', requiresInput: false }
  ];

  const outcomes = action.outcomes.length > 0 ? action.outcomes : callOutcomes;

  const getSuggestedScript = () => {
    if (action.actionType === 'call') {
      return `Hi ${action.patient.name.split(' ')[0]}, this is [Your Name] from ${action.patient.provider || 'the office'}. We're confirming your appointment for ${action.patient.appointmentTime}. ${action.issue ? `Our records show there may be an issue with your ${action.patient.payer} policy - ${action.issue.toLowerCase()}. Could you verify your current insurance information?` : 'We need to verify your insurance information.'}`;
    }
    return null;
  };

  const script = getSuggestedScript();

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-agentman-50">
          <h2 className="text-xl font-semibold text-charcoal-950">Next Best Action</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-charcoal-800" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Action Title */}
          <div className="flex items-center gap-3">
            <span className="text-4xl">{action.icon}</span>
            <h3 className="text-2xl font-semibold text-charcoal-950">{action.title}</h3>
          </div>

          {/* Patient Info */}
          <div className="bg-agentman-75 border border-slate-200 rounded-lg p-4 space-y-2">
            <div>
              <span className="text-sm text-charcoal-800">PATIENT:</span>{' '}
              <span className="font-medium text-charcoal-950">{action.patient.name}</span>
            </div>
            <div>
              <span className="text-sm text-charcoal-800">PHONE:</span>{' '}
              <span className="font-medium text-charcoal-950">{action.patient.phone || '(555) 000-0000'}</span>
            </div>
            <div>
              <span className="text-sm text-charcoal-800">ISSUE:</span>{' '}
              <span className="font-medium text-charcoal-950">{action.issue}</span>
            </div>
          </div>

          {/* Suggested Script */}
          {script && (
            <div>
              <h4 className="font-semibold text-charcoal-950 mb-2">SUGGESTED SCRIPT:</h4>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-charcoal-950 leading-relaxed">
                "{script}"
              </div>
            </div>
          )}

          {/* Log Outcome */}
          <div>
            <h4 className="font-semibold text-charcoal-950 mb-3">LOG OUTCOME:</h4>
            <div className="space-y-2">
              {outcomes.map(outcome => (
                <label
                  key={outcome.id}
                  className="flex items-start gap-3 p-3 border-2 border-slate-200 rounded-lg cursor-pointer hover:bg-agentman-75 transition-colors"
                >
                  <input
                    type="radio"
                    name="outcome"
                    value={outcome.id}
                    checked={selectedOutcome === outcome.id}
                    onChange={(e) => setSelectedOutcome(e.target.value)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <span className="text-charcoal-950">{outcome.label}</span>
                    {outcome.requiresInput && selectedOutcome === outcome.id && (
                      <input
                        type="text"
                        placeholder="Enter new insurance information"
                        value={newInsurance}
                        onChange={(e) => setNewInsurance(e.target.value)}
                        className="mt-2 w-full px-3 py-2 border border-slate-300 rounded-lg text-charcoal-950"
                      />
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block font-semibold text-charcoal-950 mb-2">Notes:</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg resize-none h-24 text-charcoal-950"
              placeholder="Add any additional notes..."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 flex justify-end gap-3 bg-agentman-50">
          <button
            onClick={onClose}
            className="px-6 py-3 border-2 border-slate-300 rounded-lg hover:bg-agentman-75 transition-colors font-medium text-charcoal-950"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!selectedOutcome}
            className="px-6 py-3 bg-agentman-500 text-white rounded-lg hover:bg-agentman-600 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            Save & Complete
          </button>
        </div>
      </div>
    </div>
  );
}