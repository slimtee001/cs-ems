
import React from 'react';
import { EMPLOYEES, PAYROLLS, RECORDS } from '../constants';
import { UsersIcon, PayrollIcon, RecordsIcon } from './Icons';
import { Employee, ViewType } from '../types';

interface DashboardProps {
    onNavigate: (view: ViewType) => void;
    onSelectEmployee: (employee: Employee) => void;
}

const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string; color: string }> = ({ icon: Icon, title, value, color }) => (
  <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6 flex items-center space-x-4 transition-transform transform hover:scale-105">
    <div className={`p-3 rounded-full ${color}`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const DashboardView: React.FC<DashboardProps> = ({ onNavigate, onSelectEmployee }) => {
  const totalEmployees = EMPLOYEES.length;
  const totalPayrollJuly = PAYROLLS
    .filter(p => p.month === 'July' && p.year === 2024)
    .reduce((sum, p) => sum + p.netSalary, 0);

  const recentRecords = RECORDS.slice(0, 4);
  const activeEmployees = EMPLOYEES.slice(0, 5);

  const getEmployeeName = (id: string) => EMPLOYEES.find(e => e.id === id)?.name || 'Unknown';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard icon={UsersIcon} title="Total Employees" value={totalEmployees.toString()} color="bg-blue-500" />
        <StatCard icon={PayrollIcon} title="July 2024 Payroll" value={`₦${(totalPayrollJuly / 1000000).toFixed(2)}M`} color="bg-green-500" />
        <StatCard icon={RecordsIcon} title="Total Records" value={RECORDS.length.toString()} color="bg-yellow-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Recent Activities</h3>
          <ul className="space-y-4">
            {recentRecords.map(record => (
              <li key={record.id} className="flex items-start space-x-4 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 dark:bg-primary/20 text-secondary dark:text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {getEmployeeName(record.employeeId).substring(0, 2)}
                </div>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-300">{record.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {getEmployeeName(record.employeeId)} - <span className="font-medium">{record.type}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
            <button onClick={() => onNavigate('records')} className="mt-4 text-sm font-semibold text-secondary dark:text-primary hover:underline">
                View all records &rarr;
            </button>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Staff On Duty</h3>
          <ul className="space-y-4">
            {activeEmployees.map(employee => (
              <li key={employee.id} onClick={() => onSelectEmployee(employee)} className="flex items-center space-x-4 cursor-pointer p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <img src={employee.avatarUrl} alt={employee.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-300">{employee.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{employee.rank}</p>
                </div>
              </li>
            ))}
          </ul>
           <button onClick={() => onNavigate('employees')} className="mt-4 text-sm font-semibold text-secondary dark:text-primary hover:underline">
                View all staff &rarr;
            </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;