import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { ViewType, SubViewType } from '@/app/App';
import SummaryStatCard from './SummaryStatCard';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface MonthlyAnalyticsViewProps {
  month: Date;
  onMonthChange: (date: Date) => void;
  onViewChange: (view: ViewType) => void;
  onSubViewChange: (subView: SubViewType, agentType?: string) => void;
}

export default function MonthlyAnalyticsView({
  month,
  onMonthChange,
  onViewChange,
  onSubViewChange
}: MonthlyAnalyticsViewProps) {
  const previousMonth = () => {
    const newDate = new Date(month);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(month);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  const formatMonth = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Mock data for charts
  const weeklyVolumeData = [
    { week: 'W1', patients: 124 },
    { week: 'W2', patients: 138 },
    { week: 'W3', patients: 126 },
    { week: 'W4', patients: 124 }
  ];

  const verificationTrendData = [
    { week: 'W1', rate: 92 },
    { week: 'W2', rate: 95 },
    { week: 'W3', rate: 93 },
    { week: 'W4', rate: 94.2 }
  ];

  const denialReasonsData = [
    { name: 'Prior Auth', value: 42, color: '#EF4444' },
    { name: 'Coding', value: 25, color: '#F59E0B' },
    { name: 'Eligibility', value: 18, color: '#3B82F6' },
    { name: 'Other', value: 15, color: '#9CA3AF' }
  ];

  const outstandingItems = [
    { category: 'Pending Prior Auth', count: 8, value: '$3,200', oldest: 'Jan 28' },
    { category: 'Unresolved Denials', count: 12, value: '$4,800', oldest: 'Jan 15' },
    { category: 'Eligibility Issues', count: 4, value: '--', oldest: 'Feb 5' },
    { category: 'Coding Review', count: 6, value: '$890*', oldest: 'Feb 3' }
  ];

  return (
    <div className="min-h-screen bg-agentman-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold text-charcoal-950">Monthly Analytics</h1>
          </div>

          <div className="flex items-center justify-between">
            {/* Month Selector */}
            <div className="flex items-center gap-2">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-charcoal-800" />
              </button>
              <div className="px-4 py-2 bg-agentman-75 rounded-lg font-medium min-w-[200px] text-center text-charcoal-950">
                {formatMonth(month)}
              </div>
              <button
                onClick={nextMonth}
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
                className="px-4 py-2 hover:bg-white rounded-md font-medium text-sm text-gray-600 hover:text-charcoal-950 transition-colors"
              >
                Week
              </button>
              <button
                onClick={() => onViewChange('month')}
                className="px-4 py-2 bg-white rounded-md shadow-sm font-medium text-sm text-charcoal-950"
              >
                Month
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-5 gap-4">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-1 text-charcoal-950">512</p>
              <p className="text-sm font-medium text-charcoal-800 mb-2">Patients Seen</p>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>↑ 8%</span>
              </div>
            </div>

            <div className="bg-white border border-green-200 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-1 text-green-600">94.2%</p>
              <p className="text-sm font-medium text-charcoal-800 mb-2">Verified Rate</p>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>↑ 2.1%</span>
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-1 text-blue-600">$48,200</p>
              <p className="text-sm font-medium text-charcoal-800 mb-2">Billed</p>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>↑ 12%</span>
              </div>
            </div>

            <div className="bg-white border border-amber-200 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-1 text-amber-600">12</p>
              <p className="text-sm font-medium text-charcoal-800 mb-2">Denials</p>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>↓ 15%</span>
              </div>
            </div>

            <div className="bg-white border border-red-200 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-1 text-red-600">$2,100</p>
              <p className="text-sm font-medium text-charcoal-800 mb-2">At Risk</p>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>↓ 40%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Patient Volume Chart */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Patient Volume by Week</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weeklyVolumeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="patients" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Verification Rate Trend */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Verification Rate Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={verificationTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[85, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
                <Line
                  type="monotone"
                  dataKey={() => 95}
                  stroke="#9CA3AF"
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-2 text-sm text-charcoal-800 text-center">Target: 95%</div>
          </div>

          {/* Denial Reasons */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Denial Reasons Breakdown</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={denialReasonsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {denialReasonsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Collection Rate */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-charcoal-950 mb-4">Collection Rate</h3>
            <div className="flex items-center justify-center h-[280px]">
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#E5E7EB"
                      strokeWidth="16"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#10B981"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${(87.3 / 100) * 502.65} 502.65`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl font-bold text-charcoal-950">87.3%</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-charcoal-800">Target: 90%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Outstanding Items Table */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-charcoal-950 mb-4">Outstanding Items Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="text-left py-3 px-4 font-semibold text-charcoal-800">Category</th>
                  <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Count</th>
                  <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Value</th>
                  <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Oldest</th>
                  <th className="text-center py-3 px-4 font-semibold text-charcoal-800">Action</th>
                </tr>
              </thead>
              <tbody>
                {outstandingItems.map((item, index) => (
                  <tr key={index} className="border-b border-slate-200 hover:bg-agentman-75">
                    <td className="py-3 px-4 text-charcoal-950">{item.category}</td>
                    <td className="py-3 px-4 text-center font-medium text-charcoal-950">{item.count}</td>
                    <td className="py-3 px-4 text-center font-medium text-charcoal-950">{item.value}</td>
                    <td className="py-3 px-4 text-center text-charcoal-800">{item.oldest}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => {
                          if (item.category === 'Unresolved Denials') {
                            onSubViewChange('denial');
                          } else if (item.category === 'Eligibility Issues') {
                            onSubViewChange('agent', 'Eligibility Agent');
                          }
                        }}
                        className="px-4 py-2 text-agentman-500 hover:text-agentman-600 font-medium"
                      >
                        [Review]
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-charcoal-800">
            * Potential additional revenue from coding suggestions
          </p>
        </div>
      </div>
    </div>
  );
}
