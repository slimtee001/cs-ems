
import React, { useState, useMemo } from 'react';
import { RECORDS, EMPLOYEES } from '../constants';
import { RecordType } from '../types';

const RecordsView: React.FC = () => {
  const [filterType, setFilterType] = useState<RecordType | 'all'>('all');

  const getEmployeeInfo = (employeeId: string) => {
    return EMPLOYEES.find(e => e.id === employeeId);
  };
  
  const filteredRecords = useMemo(() => {
    if (filterType === 'all') return RECORDS;
    return RECORDS.filter(r => r.type === filterType);
  }, [filterType]);

  const recordTypes = Object.values(RecordType);

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-0">Academic & Professional Records</h2>
        <select 
          value={filterType} 
          onChange={e => setFilterType(e.target.value as RecordType | 'all')}
          className="w-full sm:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
        >
          <option value="all">All Record Types</option>
          {recordTypes.map(type => <option key={type} value={type}>{type}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Employee</th>
              <th scope="col" className="px-6 py-3">Record Title</th>
              <th scope="col" className="px-6 py-3">Type</th>
              <th scope="col" className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => {
              const employee = getEmployeeInfo(record.employeeId);
              if (!employee) return null;
              return (
                <tr key={record.id} className="bg-white dark:bg-dark-card border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    <div className="flex items-center">
                        <img className="w-8 h-8 rounded-full mr-3" src={employee.avatarUrl} alt={employee.name} />
                        {employee.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">{record.title}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">
                        {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">{record.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filteredRecords.length === 0 && (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                <p>No records found for the selected filter.</p>
            </div>
        )}
    </div>
  );
};

export default RecordsView;
