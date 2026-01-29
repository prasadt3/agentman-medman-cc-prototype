import { useState } from 'react';
import DailyCommandCenter from '@/app/components/DailyCommandCenter';
import PatientDetailModal from '@/app/components/PatientDetailModal';
import WeeklyRollupView from '@/app/components/WeeklyRollupView';
import MonthlyAnalyticsView from '@/app/components/MonthlyAnalyticsView';
import AgentFeedView from '@/app/components/AgentFeedView';
import NextBestActionModal from '@/app/components/NextBestActionModal';
import DenialManagementView from '@/app/components/DenialManagementView';
import { Patient, Action } from '@/types';

export type ViewType = 'day' | 'week' | 'month';
export type SubViewType = 'agent' | 'denial' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('day');
  const [currentSubView, setCurrentSubView] = useState<SubViewType>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedAction, setSelectedAction] = useState<Action | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 1, 3)); // Feb 3, 2026
  const [agentType, setAgentType] = useState<string>('');

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    setCurrentSubView(null);
  };

  const handleSubViewChange = (subView: SubViewType, agentTypeParam?: string) => {
    setCurrentSubView(subView);
    if (agentTypeParam) setAgentType(agentTypeParam);
  };

  const handleBackToMain = () => {
    setCurrentSubView(null);
  };

  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleClosePatientDetail = () => {
    setSelectedPatient(null);
  };

  const handleActionClick = (action: Action) => {
    setSelectedAction(action);
  };

  const handleCloseAction = () => {
    setSelectedAction(null);
  };

  return (
    <div className="min-h-screen bg-agentman-50">
      {/* Sub-views */}
      {currentSubView === 'agent' && (
        <AgentFeedView
          agentType={agentType}
          date={selectedDate}
          onBack={handleBackToMain}
          onPatientClick={handlePatientClick}
        />
      )}
      
      {currentSubView === 'denial' && (
        <DenialManagementView
          onBack={handleBackToMain}
          onPatientClick={handlePatientClick}
        />
      )}

      {/* Main views */}
      {!currentSubView && (
        <>
          {currentView === 'day' && (
            <DailyCommandCenter
              date={selectedDate}
              onDateChange={setSelectedDate}
              onViewChange={handleViewChange}
              onPatientClick={handlePatientClick}
              onActionClick={handleActionClick}
              onSubViewChange={handleSubViewChange}
            />
          )}
          
          {currentView === 'week' && (
            <WeeklyRollupView
              weekStart={selectedDate}
              onWeekChange={setSelectedDate}
              onViewChange={handleViewChange}
              onSubViewChange={handleSubViewChange}
              onPatientClick={handlePatientClick}
            />
          )}
          
          {currentView === 'month' && (
            <MonthlyAnalyticsView
              month={selectedDate}
              onMonthChange={setSelectedDate}
              onViewChange={handleViewChange}
              onSubViewChange={handleSubViewChange}
            />
          )}
        </>
      )}

      {/* Modals */}
      {selectedPatient && (
        <PatientDetailModal
          patient={selectedPatient}
          onClose={handleClosePatientDetail}
          onActionClick={handleActionClick}
        />
      )}

      {selectedAction && (
        <NextBestActionModal
          action={selectedAction}
          onClose={handleCloseAction}
        />
      )}
    </div>
  );
}