import { Patient } from '@/types';
import { mockDenials } from '@/data/mockData';
import { XCircle, AlertTriangle, Clock, Cpu, ArrowLeft, PartyPopper } from 'lucide-react';
import SummaryStatCard from './SummaryStatCard';

interface DenialManagementViewProps {
  onBack: () => void;
  onPatientClick: (patient: Patient) => void;
}

export default function DenialManagementView({
  onBack,
  onPatientClick
}: DenialManagementViewProps) {
  const denials = mockDenials;

  const totalValue = denials.reduce((sum, denial) => sum + denial.amount, 0);
  const deadlineThisWeek = denials.filter(denial => {
    const daysUntilDeadline = Math.ceil(
      (denial.deadline.getTime() - new Date(2026, 1, 3).getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilDeadline <= 7 && daysUntilDeadline > 0;
  }).length;

  const getDaysUntilDeadline = (deadline: Date) => {
    const today = new Date(2026, 1, 3);
    const days = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Sort by deadline (earliest first)
  const sortedDenials = [...denials].sort((a, b) => 
    a.deadline.getTime() - b.deadline.getTime()
  );

  return (
    <div className="min-h-screen bg-agentman-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-agentman-500 hover:text-agentman-600 font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Command Center
          </button>
          <div className="flex items-center gap-3">
            <XCircle className="w-8 h-8 text-medical-error" />
            <h1 className="text-3xl font-semibold text-charcoal-950">
              Denials & Appeals Management
            </h1>
          </div>
        </div>
      </div>

      {/* Denial Summary */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-4 gap-4">
            <SummaryStatCard
              count={denials.length}
              label="Active Denials"
              sublabel="Blocking revenue"
              status="error"
            />
            <SummaryStatCard
              count={`$${totalValue.toLocaleString()}`}
              label="Revenue at Risk"
              sublabel="Recover with appeals"
              status="warning"
            />
            <SummaryStatCard
              count={deadlineThisWeek}
              label="Deadline This Week"
              sublabel={deadlineThisWeek > 0 ? "Prioritize these" : "None urgent"}
              status="warning"
            />
            <SummaryStatCard
              count={2}
              label="Ready to Appeal"
              sublabel="Agent prepared letters"
              status="neutral"
            />
          </div>
        </div>
      </div>

      {/* Denial Queue */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <h2 className="text-xl font-semibold text-charcoal-950 mb-4">
          Denial Queue (Sorted by deadline)
        </h2>
        <div className="space-y-4">
          {sortedDenials.map((denial) => {
            const daysUntilDeadline = getDaysUntilDeadline(denial.deadline);
            const isUrgent = daysUntilDeadline <= 5;

            return (
              <div
                key={denial.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden"
              >
                {/* Deadline Header */}
                <div className={`px-4 py-2 font-semibold flex items-center gap-2 border-l-4 ${
                  isUrgent ? 'border-l-medical-error bg-agentman-75 text-medical-error' : 'border-l-medical-warning bg-agentman-75 text-medical-warning'
                }`}>
                  <Clock className="w-4 h-4" />
                  <span>
                    DEADLINE: {formatDate(denial.deadline).toUpperCase()} ({daysUntilDeadline} days)
                  </span>
                </div>

                {/* Denial Content */}
                <div className="p-6 space-y-4">
                  {/* Patient & Claim Info */}
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-charcoal-950">{denial.patientName}</span>
                    </div>
                    <div>
                      <span className="text-charcoal-800">DOS: </span>
                      <span className="font-medium text-charcoal-950">{formatDate(denial.dateOfService)}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-lg text-charcoal-950">${denial.amount}</span>
                    </div>
                  </div>

                  {/* Denial Details */}
                  <div className="space-y-2">
                    <div>
                      <span className="text-charcoal-800">Denial Reason: </span>
                      <span className="font-medium text-charcoal-950">{denial.denialReason} ({denial.denialCode})</span>
                    </div>
                    <div>
                      <span className="text-charcoal-800">Payer: </span>
                      <span className="font-medium text-charcoal-950">{denial.payer}</span>
                    </div>
                  </div>

                  {/* Agent Analysis */}
                  <div className="bg-agentman-75 border-l-4 border-l-agentman-500 p-4 rounded">
                    <div className="flex items-start gap-2 mb-2">
                      <Cpu className="w-5 h-5 text-agentman-500 mt-0.5" />
                      <span className="font-semibold text-charcoal-950">Coding Agent Analysis:</span>
                    </div>
                    <p className="text-charcoal-800 ml-7">"{denial.agentAnalysis}"</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <button className="px-4 py-2 bg-charcoal-950 text-white rounded-lg hover:bg-charcoal-900 transition-colors font-medium text-sm">
                      Generate Appeal Letter
                    </button>
                    <button className="px-4 py-2 border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm text-charcoal-950">
                      View Claim
                    </button>
                    <button className="px-4 py-2 border border-slate-300 bg-white text-medical-error rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm">
                      Mark Write-Off
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {denials.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
            <PartyPopper className="w-16 h-16 text-medical-success mx-auto mb-4" />
            <p className="text-charcoal-800 text-lg">No active denials - Great work!</p>
          </div>
        )}
      </div>
    </div>
  );
}
