
import React, { useState } from 'react';
import { EMPLOYEES } from '../constants';
import { Employee, EmployeeStatus } from '../types';

interface EmployeesViewProps {
  onSelectEmployee: (employee: Employee) => void;
}

const getStatusBadge = (status: EmployeeStatus) => {
  switch (status) {
    case EmployeeStatus.Active:
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case EmployeeStatus.OnLeave:
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case EmployeeStatus.Sabbatical:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    case EmployeeStatus.Retired:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const EmployeesView: React.FC<EmployeesViewProps> = ({ onSelectEmployee }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = EMPLOYEES.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-0">Staff Directory</h2>
        <input
          type="text"
          placeholder="Search by name, rank, or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Name</th>
              <th scope="col" className="px-6 py-3">Rank</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Contact</th>
              <th scope="col" className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee) => (
              <tr key={employee.id} className="bg-white dark:bg-dark-card border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="w-10 h-10 rounded-full mr-4" src={employee.avatarUrl} alt={`${employee.name} avatar`} />
                    <div>
                        <div className="text-base font-semibold">{employee.name}</div>
                        <div className="font-normal text-gray-500">{employee.id}</div>
                    </div>
                  </div>
                </th>
                <td className="px-6 py-4">{employee.rank}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${getStatusBadge(employee.status)}`}>
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4">{employee.email}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onSelectEmployee(employee)}
                    className="font-medium text-secondary dark:text-primary hover:underline"
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
       {filteredEmployees.length === 0 && (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400">
            <p>No employees found matching your search.</p>
          </div>
        )}
    </div>
  );
};

export default EmployeesView;