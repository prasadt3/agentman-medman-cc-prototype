import { SummaryStatCard } from './SummaryStatCard';
import { Button } from '@/app/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { weeklyData } from '@/app/data/mockData';

export function WeeklyRollup() {
  const getCellColor = (value: number, max: number, isFuture: boolean) => {
    if (isFuture) return 'bg-gray-100 text-gray-400';
    if (value === 0) return 'bg-gray-50 text-gray-400';
    
    const ratio = value / max;
    if (ratio >= 0.9) return 'bg-green-100 text-green-800';
    if (ratio >= 0.7) return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  const totalScheduled = weeklyData.reduce((sum, day) => sum + day.scheduled, 0);
  const totalVerified = weeklyData.reduce((sum, day) => sum + day.verified, 0);
  const totalDenied = weeklyData.reduce((sum, day) => sum + day.denied, 0);
  const passRate = totalScheduled > 0 ? Math.round((totalVerified / totalScheduled) * 100) : 0;
  const unresolvedIssues = 7;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <h2 className="text-xl font-semibold text-gray-900">Feb 3-7, 2026</h2>
            <Button variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Week Summary Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <SummaryStatCard count={totalScheduled} label="Total Patients" variant="default" />
          <SummaryStatCard count={totalVerified} label="Verified" variant="success" />
          <SummaryStatCard count={passRate} label="Pass Rate %" variant="success" />
          <SummaryStatCard count={unresolvedIssues} label="Unresolved" variant="warning" />
        </div>
      </div>

      {/* Pipeline Flow Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pipeline Flow</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Day</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Sched</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Conf</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Verif</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Check</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Comp</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Billed</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Accept</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-900">Denied</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyData.map((day, index) => (
                    <tr key={day.day} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{day.day}</td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.scheduled, day.scheduled, false)}`}>
                        {day.scheduled}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.confirmed, day.scheduled, day.confirmed === 0)}`}>
                        {day.confirmed > 0 ? day.confirmed : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.verified, day.confirmed, day.verified === 0 && index > 2)}`}>
                        {day.verified > 0 ? day.verified : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.checkedIn, day.verified, day.checkedIn === 0)}`}>
                        {day.checkedIn > 0 ? day.checkedIn : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.completed, day.checkedIn, day.completed === 0)}`}>
                        {day.completed > 0 ? day.completed : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.billed, day.completed, day.billed === 0)}`}>
                        {day.billed > 0 ? day.billed : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${getCellColor(day.accepted, day.billed, day.accepted === 0)}`}>
                        {day.accepted > 0 ? day.accepted : '--'}
                      </td>
                      <td className={`text-center py-3 px-4 tabular-nums ${day.denied > 0 ? 'bg-red-100 text-red-800' : 'bg-gray-50 text-gray-400'}`}>
                        {day.denied > 0 ? day.denied : '--'}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-gray-300 font-semibold">
                    <td className="py-3 px-4 text-gray-900">TOTAL</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">{totalScheduled}</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">92</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">63</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">43</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">43</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">40</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">16</td>
                    <td className="text-center py-3 px-4 tabular-nums text-gray-900">2</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              <p>* Click any cell to drill down to patient list</p>
              <p>* "--" indicates stage not yet reached (future)</p>
              <p>* Cells are color-coded by status (green=good, red=denied, amber=pending)</p>
            </div>
          </div>
        </div>

        {/* Unresolved Issues */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Unresolved Issues This Week ({unresolvedIssues})
            </h3>

            <div className="space-y-4">
              <div className="p-4 border border-amber-200 bg-amber-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">⚠️</span>
                      <h4 className="font-semibold text-amber-900">Eligibility Issues (3)</h4>
                    </div>
                    <p className="text-sm text-amber-700">Mon: 1 | Tue: 1 | Wed: 1</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </div>

              <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">🔄</span>
                      <h4 className="font-semibold text-blue-900">Prior Auths Pending (2)</h4>
                    </div>
                    <p className="text-sm text-blue-700">Avg wait: 2.5 days | Oldest: Feb 1</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </div>

              <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">❌</span>
                      <h4 className="font-semibold text-red-900">Denials to Appeal (2)</h4>
                    </div>
                    <p className="text-sm text-red-700">Total value: $1,240 | Deadline: Feb 10</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
