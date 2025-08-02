
import React from 'react';
import { Employee } from '../types';
import { ChevronDownIcon } from './Icons';

interface HeaderProps {
  employee: Employee;
}

const Header: React.FC<HeaderProps> = ({ employee }) => {
  return (
    <header className="flex-shrink-0 bg-white dark:bg-dark-card shadow-sm h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Welcome Back!</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Here's what's happening in your department.</p>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
            <img
              src={employee.avatarUrl}
              alt={employee.name}
              className="w-10 h-10 rounded-full border-2 border-primary"
            />
            <div className="hidden sm:block text-left">
              <div className="font-semibold text-gray-700 dark:text-gray-200">{employee.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{employee.rank}</div>
            </div>
            <ChevronDownIcon className="w-5 h-5 text-gray-500 hidden sm:block"/>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
