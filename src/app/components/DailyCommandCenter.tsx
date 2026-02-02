import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Search, AlertTriangle, XCircle } from 'lucide-react';
import { Patient, Action } from '@/types';
import { mockPatients } from '@/data/mockData';
import { ViewType, SubViewType } from '@/app/App';
import SummaryStatCard from './SummaryStatCard';
import PatientCard from './PatientCard';

interface DailyCommandCenterProps {
  date: Date;
  onDateChange: (date: Date) => void;
  onViewChange: (view: ViewType) => void;
  onPatientClick: (patient: Patient) => void;
  onActionClick: (action: Action) => void;
  onSubViewChange: (subView: SubViewType, agentType?: string) => void;
}

export default function DailyCommandCenter({
  date,
  onDateChange,
  onViewChange,
  onPatientClick,
  onActionClick,
  onSubViewChange
}: DailyCommandCenterProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterStage, setFilterStage] = useState<string>('all');
  const [needsActionOnly, setNeedsActionOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [onTrackExpanded, setOnTrackExpanded] = useState(false);

  const patients = mockPatients;

  // Calculate summary stats
  const stats = useMemo(() => {
    const scheduled = patients.length;
    const confirmed = patients.filter(p => 
      p.journey.some(s => s.name === 'Confirmed' && s.status === 'completed')
    ).length;
    const verified = patients.filter(p => 
      p.journey.some(s => s.name === 'Verified' && s.status === 'completed')
    ).length;
    const needsAction = patients.filter(p => 
      p.status === 'needs-action' || p.status === 'failed'
    ).length;
    const failed = patients.filter(p => p.status === 'failed').length;

    return { scheduled, confirmed, verified, needsAction, failed };
  }, [patients]);

  // Filter patients
  const filteredPatients = useMemo(() => {
    return patients.filter(patient => {
      if (needsActionOnly && patient.status !== 'needs-action' && patient.status !== 'failed') {
        return false;
      }
      if (filterStatus !== 'all' && patient.status !== filterStatus) {
        return false;
      }
      if (searchQuery && !patient.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [patients, needsActionOnly, filterStatus, searchQuery]);

  // Group patients
  const needsActionPatients = filteredPatients.filter(p => 
    p.status === 'needs-action' || p.status === 'failed'
  );
  const onTrackPatients = filteredPatients.filter(p => 
    p.status === 'on-track' || p.status === 'in-progress'
  );

  const previousDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const nextDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-agentman-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold text-charcoal-950">Medman Command Center</h1>
          </div>

          <div className="flex items-center justify-between">
            {/* Date Selector */}
            <div className="flex items-center gap-2">
              <button
                onClick={previousDay}
                className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-charcoal-800" />
              </button>
              <div className="px-4 py-2 bg-agentman-75 rounded-lg font-medium min-w-[180px] text-center text-charcoal-950">
                {formatDate(date)}
              </div>
              <button
                onClick={nextDay}
                className="p-2 hover:bg-agentman-75 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-charcoal-800" />
              </button>
            </div>

            {/* View Toggle */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => onViewChange('day')}
                className="px-4 py-2 bg-white rounded-md shadow-sm font-medium text-sm text-charcoal-950"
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
                className="px-4 py-2 hover:bg-white rounded-md font-medium text-sm text-gray-600 hover:text-charcoal-950 transition-colors"
              >
                Month
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-5 gap-4">
            <SummaryStatCard
              count={stats.scheduled}
              label="Total Scheduled"
              sublabel="Today's appointments"
              status="neutral"
              isActive={filterStatus === 'all'}
              onClick={() => setFilterStatus('all')}
            />
            <SummaryStatCard
              count={stats.confirmed}
              label="Confirmed"
              sublabel="Ready for check-in"
              status="info"
              isActive={filterStatus === 'confirmed'}
              onClick={() => setFilterStatus('confirmed')}
            />
            <SummaryStatCard
              count={stats.verified}
              label="Verified"
              sublabel="Handled by agent"
              status="success"
              isActive={filterStatus === 'verified'}
              onClick={() => setFilterStatus('verified')}
            />
            <SummaryStatCard
              count={stats.needsAction}
              label="Blocking Revenue"
              sublabel={stats.needsAction > 0 ? "Review now" : "All clear"}
              status="warning"
              isActive={filterStatus === 'needs-action'}
              onClick={() => setFilterStatus('needs-action')}
            />
            <SummaryStatCard
              count={stats.failed}
              label="At Risk"
              sublabel={stats.failed > 0 ? "Urgent attention" : "None"}
              status="error"
              isActive={filterStatus === 'failed'}
              onClick={() => setFilterStatus('failed')}
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <select
              className="px-4 py-2 border border-slate-300 rounded-lg bg-white text-charcoal-950"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Patients</option>
              <option value="on-track">On Track</option>
              <option value="needs-action">Needs Action</option>
              <option value="failed">Failed</option>
              <option value="in-progress">In Progress</option>
            </select>

            <select
              className="px-4 py-2 border border-slate-300 rounded-lg bg-white text-charcoal-950"
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
            >
              <option value="all">All Stages</option>
              <option value="scheduled">Scheduled</option>
              <option value="confirmed">Confirmed</option>
              <option value="verified">Verified</option>
              <option value="checked-in">Checked-in</option>
              <option value="completed">Completed</option>
            </select>

            <label className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg cursor-pointer hover:bg-agentman-75">
              <input
                type="checkbox"
                checked={needsActionOnly}
                onChange={(e) => setNeedsActionOnly(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-charcoal-950">Needs Action Only</span>
            </label>

            <div className="flex-1" />

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg w-64 text-charcoal-950"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Needs Action Section */}
        {needsActionPatients.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-semibold text-charcoal-950">
                NEEDS ACTION ({needsActionPatients.length})
              </h2>
            </div>
            <div className="space-y-4">
              {needsActionPatients.map(patient => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  variant="issue"
                  onPatientClick={onPatientClick}
                  onActionClick={onActionClick}
                />
              ))}
            </div>
          </div>
        )}

        {/* On Track Section */}
        {onTrackPatients.length > 0 && (
          <div>
            <div
              className="flex items-center justify-between mb-4 cursor-pointer hover:bg-agentman-75 p-2 rounded-lg -ml-2"
              onClick={() => setOnTrackExpanded(!onTrackExpanded)}
            >
              <h2 className="text-xl font-semibold text-charcoal-950">
                ON TRACK ({onTrackPatients.length})
              </h2>
              <button className="p-1">
                {onTrackExpanded ? (
                  <ChevronUp className="w-5 h-5 text-charcoal-800" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-charcoal-800" />
                )}
              </button>
            </div>

            {onTrackExpanded ? (
              <div className="space-y-2">
                {onTrackPatients.map(patient => (
                  <PatientCard
                    key={patient.id}
                    patient={patient}
                    variant="compact"
                    onPatientClick={onPatientClick}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-charcoal-800">
                {onTrackPatients.length} patients progressing normally. Click to expand.
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {filteredPatients.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
            <p className="text-charcoal-800 text-lg">No patients match your current filters</p>
          </div>
        )}
      </div>
    </div>
  );
}