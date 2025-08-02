import React, { useState, useCallback } from 'react';
import { ViewType, Employee } from './types';
import { EMPLOYEES } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import EmployeesView from './components/EmployeesView';
import PayrollView from './components/PayrollView';
import RecordsView from './components/RecordsView';
import EmployeeProfile from './components/EmployeeProfile';
import ChatView from './components/ChatView';
import CourseAllocationView from './components/CourseAllocationView';
import AttendanceView from './components/AttendanceView';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('dashboard');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const handleSelectEmployee = useCallback((employee: Employee) => {
    setSelectedEmployee(employee);
    setView('employees');
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedEmployee(null);
    setView('employees');
  }, []);
  
  const renderView = () => {
    if (selectedEmployee && view === 'employees') {
      return <EmployeeProfile employee={selectedEmployee} onBack={handleBackToList} />;
    }

    switch (view) {
      case 'dashboard':
        return <DashboardView onNavigate={setView} onSelectEmployee={handleSelectEmployee} />;
      case 'employees':
        return <EmployeesView onSelectEmployee={handleSelectEmployee} />;
      case 'payroll':
        return <PayrollView />;
      case 'records':
        return <RecordsView />;
      case 'course-allocation':
        return <CourseAllocationView />;
       case 'attendance':
        return <AttendanceView />;
      case 'chat':
        return <ChatView />;
      default:
        return <DashboardView onNavigate={setView} onSelectEmployee={handleSelectEmployee} />;
    }
  };
  
  const handleSetView = useCallback((newView: ViewType) => {
    setSelectedEmployee(null);
    setView(newView);
  }, []);

  return (
    <div className="flex h-screen bg-light-bg dark:bg-dark-bg text-gray-800 dark:text-dark-text">
      <Sidebar currentView={view} setView={handleSetView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header employee={EMPLOYEES[0]} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light-bg dark:bg-dark-bg p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;