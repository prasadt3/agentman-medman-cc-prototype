import { SummaryStatCard } from './SummaryStatCard';
import { Button } from '@/app/components/ui/button';
import { ArrowLeft, FileText, Eye, X } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { mockDenials } from '@/app/data/mockData';

interface DenialManagementProps {
  onBack: () => void;
}

export function DenialManagement({ onBack }: DenialManagementProps) {
  const getDaysUntilDeadline = (deadline: string) => {
    // Simple calculation for display
    if (deadline === 'Feb 10') return 3;
    if (deadline === 'Feb 12') return 5;
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Command Center
        </Button>
        
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          ❌ DENIALS & APPEALS MANAGEMENT
        </h2>

        {/* Denial Summary */}
        <div className="grid grid-cols-4 gap-4">
          <SummaryStatCard count={12} label="Active Denials" variant="error" />
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-red-700 tabular-nums">$4,800</div>
            <div className="text-sm text-gray-600 mt-1">At Risk</div>
          </div>
          <SummaryStatCard count={3} label="Deadline This Week" variant="warning" />
          <SummaryStatCard count={2} label="Ready to Appeal" variant="info" />
        </div>
      </div>

      {/* Denial Queue */}
      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Denial Queue (Sorted by deadline)
        </h3>

        {mockDenials.map((denial) => {
          const daysLeft = getDaysUntilDeadline(denial.deadline);
          const isUrgent = daysLeft <= 3;

          return (
            <Card key={denial.id} className={`border-l-4 ${isUrgent ? 'border-l-red-500' : 'border-l-amber-500'}`}>
              <div className={`p-4 ${isUrgent ? 'bg-red-50' : 'bg-amber-50'} border-b ${isUrgent ? 'border-red-200' : 'border-amber-200'}`}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚠️</span>
                  <h4 className={`font-semibold ${isUrgent ? 'text-red-900' : 'text-amber-900'}`}>
                    DEADLINE: {denial.deadline.toUpperCase()} ({daysLeft} days)
                  </h4>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">👤</span>
                      <div>
                        <h5 className="font-semibold text-gray-900">{denial.patientName}</h5>
                        <p className="text-sm text-gray-600">DOS: {denial.dos}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Amount:</span>{' '}
                        <span className="font-semibold text-red-700">${denial.amount}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Payer:</span>{' '}
                        <span className="font-medium">{denial.payer}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-3">
                      <span className="text-sm text-gray-600">Denial Reason:</span>
                      <p className="font-medium text-gray-900 mt-1">
                        {denial.reason} ({denial.reasonCode})
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">🤖</span>
                    <div className="flex-1">
                      <h6 className="font-semibold text-blue-900 mb-2">Coding Agent Analysis:</h6>
                      <p className="text-sm text-blue-800">"{denial.agentAnalysis}"</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Appeal Letter
                  </Button>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    View Claim
                  </Button>
                  <Button variant="outline" className="text-red-600 hover:text-red-700">
                    <X className="w-4 h-4 mr-2" />
                    Mark Write-Off
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}

        {/* Additional Denials */}
        <Card className="border-l-4 border-l-amber-500">
          <div className="p-4 bg-amber-50 border-b border-amber-200">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚠️</span>
              <h4 className="font-semibold text-amber-900">DEADLINE: FEB 15 (8 days)</h4>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">👤</span>
                  <div>
                    <h5 className="font-semibold text-gray-900">David Martinez</h5>
                    <p className="text-sm text-gray-600">DOS: Jan 20</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-600">Amount:</span>{' '}
                    <span className="font-semibold text-red-700">$650</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Payer:</span>{' '}
                    <span className="font-medium">Cigna</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3">
                  <span className="text-sm text-gray-600">Denial Reason:</span>
                  <p className="font-medium text-gray-900 mt-1">
                    Incorrect coding (CO-11)
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
              <div className="flex items-start gap-2">
                <span className="text-lg flex-shrink-0">🤖</span>
                <div className="flex-1">
                  <h6 className="font-semibold text-blue-900 mb-2">Coding Agent Analysis:</h6>
                  <p className="text-sm text-blue-800">
                    "Recommended code 99214 instead of 99213 based on documentation. Resubmit with corrected code."
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <FileText className="w-4 h-4 mr-2" />
                Generate Appeal Letter
              </Button>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View Claim
              </Button>
              <Button variant="outline" className="text-red-600 hover:text-red-700">
                <X className="w-4 h-4 mr-2" />
                Mark Write-Off
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
