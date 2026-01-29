import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Patient } from '@/types';
import { mockWeeklyData } from '@/data/mockData';
import { ViewType, SubViewType } from '@/app/App';
import SummaryStatCard from './SummaryStatCard';

interface WeeklyRollupViewProps {
  weekStart: Date;
  onWeekChange: (date: Date) => void;
  onViewChange: (view: ViewType) => void;
  onSubViewChange: (subView: SubViewType, agentType?: string) => void;
  onPatientClick: (patient: Patient) => void;
}

export default function WeeklyRollupView({
  weekStart,
  onWeekChange,
  onViewChange,
  onSubViewChange
}: WeeklyRollupViewProps) {
  const weekData = mockWeeklyData;

  const previousWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() - 7);
    onWeekChange(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() + 7);
    onWeekChange(newDate);
  };

  const formatWeekRange = (date: Date) => {
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 4); // Mon-Fri
    return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { day: 'numeric' })}, ${date.getFullYear()}`;
  };

  const totals = weekData.reduce((acc, day) => ({
    scheduled: acc.scheduled + day.scheduled,
    confirmed: acc.confirmed + day.confirmed,
    verified: acc.verified + day.verified,
    checkedIn: acc.checkedIn + day.checkedIn,
    completed: acc.completed + day.completed,
    billed: acc.billed + day.billed,
    accepted: acc.accepted + day.accepted,
    denied: acc.denied + day.denied
  }), {
    scheduled: 0, confirmed: 0, verified: 0, checkedIn: 0,
    completed: 0, billed: 0, accepted: 0, denied: 0
  });

  const passRate = totals.verified > 0 ? Math.round((totals.verified / totals.scheduled) * 100) : 0;
  const unresolvedIssues = 7; // Mock data

  const getCellColor = (value: number | undefined, stage: string) => {
    if (value === undefined || value === 0) return 'bg-agentman-75 text-slate-400';
    if (stage === 'denied' && value > 0) return 'bg-red-100 text-red-700 font-semibold';
    if (stage === 'accepted') return 'bg-green-100 text-green-700';
    return 'bg-white text-charcoal-950';
  };

  return (
    <div className="min-h-screen bg-agentman-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold text-charcoal-950">Weekly Rollup</h1>
          </div>

          <div className="flex items-center justify-between">
            {/* Week Selector */}
            <div className="flex items-center gap-2">
              <button
                onClick={previousWeek}
                className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-charcoal-800" />
              </button>
              <div className="px-4 py-2 bg-agentman-75 rounded-lg font-medium min-w-[220px] text-center text-charcoal-950">
                {formatWeekRange(weekStart)}
              </div>
              <button
                onClick={nextWeek}
                className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-charcoal-800" />
              </button>
            </div>

            {/* View Toggle */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onViewChange('day')}
                className="px-4 py-2 hover:bg-white rounded-md font-medium text-sm text-gray-600 hover:text-charcoal-950 transition-colors"
              >
                Day
              </button>
              <button
                onClick={() => onViewChange('week')}
                className="px-4 py-2 bg-white rounded-md shadow-sm font-medium text-sm text-charcoal-950"
              >
                Week
              </button>
              <button
                onClick={() => onViewChange('month')}
                className="px-4 py-2 hover:bg-white rounded-md font-medium text-sm text-gray-600 hover:text-charcoal-950 transition-colors"
              >
                Month
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Week Summary Metrics */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-4 gap-4">
            <SummaryStatCard count={totals.scheduled} label="Total Patients" status="neutral" />
            <SummaryStatCard count={totals.verified} label="Verified" status="success" />
            <SummaryStatCard count={passRate} label={`${passRate}% Pass Rate`} status="info" />
            <SummaryStatCard count={unresolvedIssues} label="Unresolved" status="warning" />
          </div>
        </div>
      </div>

      {/* Pipeline Flow Table */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-charcoal-950 mb-4">Pipeline Flow Table</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="text-left py-3 px-4 font-semibold text-charcoal-800"></th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Sched</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Conf</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Verif</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Check</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Comp</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Billed</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Accept</th>
                    <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Denied</th>
                  </tr>
                </thead>
                <tbody>
                  {weekData.map((day) => (
                    <tr key={day.day} className="border-b border-slate-200 hover:bg-agentman-75">
                      <td className="py-3 px-4 font-medium text-charcoal-950">{day.day}</td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.scheduled, 'scheduled')}`}>
                        {day.scheduled}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.confirmed, 'confirmed')}`}>
                        {day.confirmed}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.verified, 'verified')}`}>
                        {day.verified}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.checkedIn, 'checkedIn')}`}>
                        {day.checkedIn || '--'}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.completed, 'completed')}`}>
                        {day.completed || '--'}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.billed, 'billed')}`}>
                        {day.billed || '--'}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.accepted, 'accepted')}`}>
                        {day.accepted || '--'}
                      </td>
                      <td className={`py-3 px-4 text-center ${getCellColor(day.denied, 'denied')}`}>
                        {day.denied || '--'}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-300 bg-agentman-75 font-semibold">
                    <td className="py-3 px-4 text-charcoal-950">TOTAL</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.scheduled}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.confirmed}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.verified}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.checkedIn}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.completed}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.billed}</td>
                    <td className="py-3 px-4 text-center text-charcoal-950">{totals.accepted}</td>
                    <td className="py-3 px-4 text-center text-red-700">{totals.denied}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-charcoal-800">
              * Click any cell to drill down to patient list
              <br />* "--" indicates stage not yet reached (future)
              <br />* Color cells by status (green=good, red=denied, amber=pending)
            </p>
          </div>
        </div>

        {/* Unresolved Issues */}
        <div className="mt-6 space-y-4">
          <h2 className="text-xl font-semibold text-charcoal-950">Unresolved Issues This Week (7)</h2>

          <div
            className="bg-white border-2 border-amber-200 rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onSubViewChange('agent', 'Eligibility Agent')}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">⚠️</span>
                  <span className="font-semibold text-lg text-charcoal-950">Eligibility Issues (3)</span>
                </div>
                <div className="text-sm text-charcoal-800">Mon: 1 | Tue: 1 | Wed: 1</div>
              </div>
              <button className="px-4 py-2 text-agentman-500 hover:text-agentman-600 font-medium">
                View All
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-blue-200 rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">🔄</span>
                  <span className="font-semibold text-lg text-charcoal-950">Prior Auths Pending (2)</span>
                </div>
                <div className="text-sm text-charcoal-800">Avg wait: 2.5 days | Oldest: Feb 1</div>
              </div>
              <button className="px-4 py-2 text-agentman-500 hover:text-agentman-600 font-medium">
                View All
              </button>
            </div>
          </div>

          <div
            className="bg-white border-2 border-red-200 rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onSubViewChange('denial')}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">❌</span>
                  <span className="font-semibold text-lg text-charcoal-950">Denials to Appeal (2)</span>
                </div>
                <div className="text-sm text-charcoal-800">Total value: $1,240 | Deadline: Feb 10</div>
              </div>
              <button className="px-4 py-2 text-agentman-500 hover:text-agentman-600 font-medium">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}