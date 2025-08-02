import React, { useState, useMemo } from 'react';
import { ATTENDANCE_RECORDS, EMPLOYEES, COURSES } from '../constants';
import { AttendanceStatus } from '../types';

const AttendanceView: React.FC = () => {
    
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [searchTerm, setSearchTerm] = useState('');

  const getEmployee = (employeeId: string) => EMPLOYEES.find(e => e.id === employeeId);
  const getCourse = (courseCode: string) => COURSES.find(c => c.code === courseCode);
  
  const getStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.Present:
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case AttendanceStatus.Absent:
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredRecords = useMemo(() => {
    return ATTENDANCE_RECORDS
      .map(record => ({
        ...record,
        employee: getEmployee(record.employeeId),
        course: getCourse(record.courseCode),
      }))
      .filter(record => {
        const dateMatch = record.date === selectedDate;
        if (!dateMatch) return false;

        const term = searchTerm.toLowerCase();
        const employeeMatch = record.employee?.name.toLowerCase().includes(term);
        const courseMatch = record.course?.title.toLowerCase().includes(term);
        
        return employeeMatch || courseMatch;
      });
  }, [selectedDate, searchTerm]);

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Lecture Attendance</h2>
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
          />
          <input
            type="text"
            placeholder="Search by lecturer or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Lecturer</th>
              <th scope="col" className="px-6 py-3">Course</th>
              <th scope="col" className="px-6 py-3">Time</th>
              <th scope="col" className="px-6 py-3 text-center">Status</th>
              <th scope="col" className="px-6 py-3">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr key={record.id} className="bg-white dark:bg-dark-card border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4">
                  {record.employee ? (
                    <div className="flex items-center">
                      <img className="w-8 h-8 rounded-full mr-3" src={record.employee.avatarUrl} alt={record.employee.name} />
                      <span className="font-medium text-gray-900 dark:text-white">{record.employee.name}</span>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Unknown</span>
                  )}
                </td>
                <td className="px-6 py-4">
                    {record.course ? (
                        <div>
                            <div className="font-semibold text-gray-800 dark:text-gray-200">{record.course.title}</div>
                            <div className="text-xs text-gray-500">{record.course.code}</div>
                        </div>
                    ) : (
                        <span className="text-gray-400 italic">Unknown Course</span>
                    )}
                </td>
                <td className="px-6 py-4">{record.time}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${getStatusBadge(record.status)}`}>
                    {record.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredRecords.length === 0 && (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400">
            <p>No attendance records found for {new Date(selectedDate).toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.</p>
          </div>
        )}
    </div>
  );
};

export default AttendanceView;