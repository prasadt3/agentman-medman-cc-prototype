import { SummaryStatCard } from './SummaryStatCard';
import { Button } from '@/app/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyVolumeData, verificationTrendData, denialReasonsData } from '@/app/data/mockData';

export function MonthlyAnalytics() {
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <h2 className="text-xl font-semibold text-gray-900">February 2026</h2>
            <Button variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-gray-900 tabular-nums">512</div>
            <div className="text-sm text-gray-600 mt-1">Patients Seen</div>
            <div className="text-xs text-green-600 mt-1 font-medium">↑ 8%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-gray-900 tabular-nums">94.2%</div>
            <div className="text-sm text-gray-600 mt-1">Verified Rate</div>
            <div className="text-xs text-green-600 mt-1 font-medium">↑ 2.1%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-gray-900 tabular-nums">$48,200</div>
            <div className="text-sm text-gray-600 mt-1">Billed</div>
            <div className="text-xs text-green-600 mt-1 font-medium">↑ 12%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-gray-900 tabular-nums">12</div>
            <div className="text-sm text-gray-600 mt-1">Denials</div>
            <div className="text-xs text-green-600 mt-1 font-medium">↓ 15%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-3xl font-bold text-gray-900 tabular-nums">$2,100</div>
            <div className="text-sm text-gray-600 mt-1">At Risk</div>
            <div className="text-xs text-green-600 mt-1 font-medium">↓ 40%</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-6">
          {/* Patient Volume Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Volume by Week</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyVolumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="week" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '6px' }}
                />
                <Bar dataKey="patients" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Verification Rate Trend */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Rate Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={verificationTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="week" stroke="#6B7280" />
                <YAxis stroke="#6B7280" domain={[85, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '6px' }}
                  formatter={(value) => `${value}%`}
                />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey={() => 95} 
                  stroke="#9CA3AF" 
                  strokeDasharray="5 5"
                  name="Target"
                  dot={false}
                />
                <Legend />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Denial Reasons Breakdown */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Denial Reasons Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={denialReasonsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                >
                  {denialReasonsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Collection Rate */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Collection Rate</h3>
            <div className="flex items-center justify-center h-[250px]">
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-48 h-48">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - 0.873)}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <div className="text-4xl font-bold text-gray-900">87.3%</div>
                    <div className="text-sm text-gray-600 mt-1">Current</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">
                  Target: <span className="font-semibold">90%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Outstanding Items Table */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Outstanding Items Summary</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Count</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Value</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Oldest</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">Pending Prior Auth</td>
                  <td className="text-center py-3 px-4 tabular-nums">8</td>
                  <td className="text-center py-3 px-4 tabular-nums">$3,200</td>
                  <td className="text-center py-3 px-4">Jan 28</td>
                  <td className="text-center py-3 px-4">
                    <Button variant="outline" size="sm">Review</Button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">Unresolved Denials</td>
                  <td className="text-center py-3 px-4 tabular-nums">12</td>
                  <td className="text-center py-3 px-4 tabular-nums">$4,800</td>
                  <td className="text-center py-3 px-4">Jan 15</td>
                  <td className="text-center py-3 px-4">
                    <Button variant="outline" size="sm">Review</Button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">Eligibility Issues</td>
                  <td className="text-center py-3 px-4 tabular-nums">4</td>
                  <td className="text-center py-3 px-4 tabular-nums">--</td>
                  <td className="text-center py-3 px-4">Feb 5</td>
                  <td className="text-center py-3 px-4">
                    <Button variant="outline" size="sm">Review</Button>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">Coding Review</td>
                  <td className="text-center py-3 px-4 tabular-nums">6</td>
                  <td className="text-center py-3 px-4 tabular-nums">$890*</td>
                  <td className="text-center py-3 px-4">Feb 3</td>
                  <td className="text-center py-3 px-4">
                    <Button variant="outline" size="sm">Review</Button>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-xs text-gray-500">
              * Potential additional revenue from coding suggestions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
