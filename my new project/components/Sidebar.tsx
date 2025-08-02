import React from 'react';
import { ViewType } from '../types';
import { LogoIcon, DashboardIcon, UsersIcon, PayrollIcon, RecordsIcon, LogoutIcon, ChatIcon, CollectionIcon, CalendarIcon } from './Icons';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'employees', label: 'Employees', icon: UsersIcon },
    { id: 'payroll', label: 'Payroll', icon: PayrollIcon },
    { id: 'records', label: 'Records', icon: RecordsIcon },
    { id: 'course-allocation', label: 'Course Allocation', icon: CollectionIcon },
    { id: 'attendance', label: 'Attendance', icon: CalendarIcon },
    { id: 'chat', label: 'Messages', icon: ChatIcon },
  ];

  const handleNavClick = (view: ViewType) => {
    setView(view);
  };

  return (
    <div className="w-64 bg-primary dark:bg-gray-900 flex-col hidden sm:flex">
      <div className="flex items-center justify-center h-20 border-b border-primary-dark dark:border-gray-700">
        <LogoIcon className="w-8 h-8 mr-3 text-secondary dark:text-primary" />
        <h1 className="text-2xl font-bold text-secondary dark:text-primary">RUGIPO-CS</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.id as ViewType);
            }}
            className={`flex items-center px-4 py-3 text-base rounded-lg transition-colors duration-200 ${
              currentView === item.id
                ? 'bg-primary-dark dark:bg-gray-700 text-black dark:text-white font-semibold'
                : 'text-gray-800 hover:bg-primary-dark dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white hover:text-black'
            }`}
          >
            <item.icon className="w-6 h-6 mr-3" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="px-4 py-6 border-t border-primary-dark dark:border-gray-700">
        <a href="#" className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-primary-dark dark:hover:bg-gray-700 hover:text-black dark:hover:text-white">
          <LogoutIcon className="w-6 h-6 mr-3" />
          <span>Logout</span>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;