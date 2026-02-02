import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Search, DollarSign, ClipboardList, CheckCircle2, Code, XCircle, Cpu, ArrowLeft, AlertTriangle, Check } from 'lucide-react';
import { Patient } from '@/types';
import { mockPatients } from '@/data/mockData';
import SummaryStatCard from './SummaryStatCard';

interface AgentFeedViewProps {
  agentType: string;
  date: Date;
  onBack: () => void;
  onPatientClick: (patient: Patient) => void;
}

// Get appropriate icon for agent type
function AgentIcon({ agentType, className }: { agentType: string; className?: string }) {
  const iconClass = className || "w-6 h-6";
  if (agentType.includes('Eligibility')) return <Search className={iconClass} />;
  if (agentType.includes('Benefits')) return <DollarSign className={iconClass} />;
  if (agentType.includes('Prior Auth')) return <ClipboardList className={iconClass} />;
  if (agentType.includes('Confirmation')) return <CheckCircle2 className={iconClass} />;
  if (agentType.includes('Coding')) return <Code className={iconClass} />;
  if (agentType.includes('Denial')) return <XCircle className={iconClass} />;
  return <Cpu className={iconClass} />;
}

export default function AgentFeedView({
  agentType,
  date,
  onBack,
  onPatientClick
}: AgentFeedViewProps) {
  const [passedExpanded, setPassedExpanded] = useState(false);

  // Filter patients based on agent activity
  const agentResults = useMemo(() => {
    const results = mockPatients.map(patient => {
      const agentActivity = patient.agentActivities.find(
        a => a.agentName === agentType
      );
      return { patient, activity: agentActivity };
    }).filter(r => r.activity !== undefined);

    const checked = results.length;
    const passed = results.filter(r => r.activity?.status === 'success').length;
    const failed = results.filter(r => r.activity?.status === 'failed').length;
    const review = results.filter(r => r.activity?.status === 'warning').length;

    return {
      all: results,
      stats: { checked, passed, failed, review },
      failed: results.filter(r => r.activity?.status === 'failed'),
      review: results.filter(r => r.activity?.status === 'warning'),
      passed: results.filter(r => r.activity?.status === 'success')
    };
  }, [agentType]);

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
            <AgentIcon agentType={agentType} className="w-8 h-8 text-charcoal-800" />
            <h1 className="text-3xl font-semibold text-charcoal-950">
              {agentType} - Today's Results
            </h1>
          </div>
        </div>
      </div>

      {/* Agent Summary */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-4 gap-4">
            <SummaryStatCard
              count={agentResults.stats.checked}
              label="Processed"
              sublabel="By agent today"
              status="neutral"
            />
            <SummaryStatCard
              count={agentResults.stats.passed}
              label="Passed"
              sublabel="No action needed"
              status="success"
            />
            <SummaryStatCard
              count={agentResults.stats.failed}
              label="Failed"
              sublabel={agentResults.stats.failed > 0 ? "Action required" : "None"}
              status="error"
            />
            <SummaryStatCard
              count={agentResults.stats.review}
              label="Needs Review"
              sublabel={agentResults.stats.review > 0 ? "Verify these" : "None"}
              status="warning"
            />
          </div>
        </div>
      </div>

      {/* Results Feed */}
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Failed Section */}
        {agentResults.failed.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-charcoal-950 mb-4">
              FAILED ({agentResults.failed.length})
            </h2>
            <div className="space-y-3">
              {agentResults.failed.map(({ patient, activity }) => (
                <div
                  key={patient.id}
                  className="bg-white border border-slate-200 border-l-4 border-l-medical-error rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <XCircle className="w-6 h-6 text-medical-error" />
                      <div>
                        <span className="font-semibold text-lg text-charcoal-950">{patient.name}</span>
                        <span className="text-charcoal-800 ml-2">| {patient.appointmentTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-9 space-y-2">
                    <p className="text-medical-error font-medium">{activity?.message}</p>
                    {activity?.details && (
                      <p className="text-sm text-charcoal-800">{activity.details}</p>
                    )}
                    <div className="flex gap-2 mt-3">
                      {patient.nextAction && (
                        <button className="px-4 py-2 bg-charcoal-950 text-white rounded-lg hover:bg-charcoal-900 transition-colors text-sm font-medium">
                          {patient.nextAction.buttonText}
                        </button>
                      )}
                      <button
                        onClick={() => onPatientClick(patient)}
                        className="px-4 py-2 text-agentman-500 hover:text-agentman-600 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Needs Review Section */}
        {agentResults.review.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-charcoal-950 mb-4">
              NEEDS REVIEW ({agentResults.review.length})
            </h2>
            <div className="space-y-3">
              {agentResults.review.map(({ patient, activity }) => (
                <div
                  key={patient.id}
                  className="bg-white border border-slate-200 border-l-4 border-l-medical-warning rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-medical-warning" />
                      <div>
                        <span className="font-semibold text-lg text-charcoal-950">{patient.name}</span>
                        <span className="text-charcoal-800 ml-2">| {patient.appointmentTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-9 space-y-2">
                    <p className="text-medical-warning font-medium">{activity?.message}</p>
                    {activity?.details && (
                      <p className="text-sm text-charcoal-800">{activity.details}</p>
                    )}
                    <div className="flex gap-2 mt-3">
                      {patient.nextAction && (
                        <button className="px-4 py-2 bg-charcoal-950 text-white rounded-lg hover:bg-charcoal-900 transition-colors text-sm font-medium">
                          {patient.nextAction.buttonText}
                        </button>
                      )}
                      <button
                        onClick={() => onPatientClick(patient)}
                        className="px-4 py-2 text-agentman-500 hover:text-agentman-600 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Passed Section */}
        {agentResults.passed.length > 0 && (
          <div>
            <div
              className="flex items-center justify-between mb-4 cursor-pointer hover:bg-agentman-75 p-2 rounded-lg -ml-2"
              onClick={() => setPassedExpanded(!passedExpanded)}
            >
              <h2 className="text-xl font-semibold text-charcoal-950">
                PASSED ({agentResults.passed.length})
              </h2>
              <button className="p-1">
                {passedExpanded ? (
                  <ChevronUp className="w-5 h-5 text-charcoal-800" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-charcoal-800" />
                )}
              </button>
            </div>

            {passedExpanded ? (
              <div className="space-y-2">
                {agentResults.passed.map(({ patient, activity }) => (
                  <div
                    key={patient.id}
                    className="bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm transition-shadow cursor-pointer"
                    onClick={() => onPatientClick(patient)}
                  >
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-medical-success" />
                      <span className="font-medium text-charcoal-950">{patient.name}</span>
                      <span className="text-charcoal-800">| {patient.appointmentTime}</span>
                      <span className="text-sm text-medical-success">- {activity?.message}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-charcoal-800">
                All {agentResults.passed.length} patients verified successfully. Click to expand.
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {agentResults.all.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
            <p className="text-charcoal-800 text-lg">No results from {agentType} today</p>
          </div>
        )}
      </div>
    </div>
  );
}
