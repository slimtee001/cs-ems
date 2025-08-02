import React, { useState, useMemo } from 'react';
import { COURSES, COURSE_ALLOCATIONS, EMPLOYEES } from '../constants';
import { Level, Course } from '../types';

const CourseAllocationView: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState<Level | 'all'>('all');

  const levels = ['all', ...Object.values(Level)];

  const allocations = useMemo(() => {
    const allocationMap = new Map<string, string | null>();
    COURSE_ALLOCATIONS.forEach(alloc => {
      allocationMap.set(alloc.courseCode, alloc.employeeId);
    });

    return COURSES.map(course => {
      const employeeId = allocationMap.get(course.code) || null;
      const employee = employeeId ? EMPLOYEES.find(e => e.id === employeeId) : null;
      return {
        ...course,
        employee,
      };
    });
  }, []);

  const filteredAllocations = useMemo(() => {
    if (activeLevel === 'all') {
      return allocations;
    }
    return allocations.filter(alloc => alloc.level === activeLevel);
  }, [activeLevel, allocations]);

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-0">Course Allocation</h2>
        <div className="flex flex-wrap space-x-1 sm:space-x-2 rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
          {levels.map(level => (
            <button
              key={level}
              onClick={() => setActiveLevel(level as Level | 'all')}
              className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
                activeLevel === level
                  ? 'bg-primary text-black shadow'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {level === 'all' ? 'All Levels' : level}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Course Code</th>
              <th scope="col" className="px-6 py-3">Course Title</th>
              <th scope="col" className="px-6 py-3 text-center">Units</th>
              <th scope="col" className="px-6 py-3">Level</th>
              <th scope="col" className="px-6 py-3">Assigned Lecturer</th>
            </tr>
          </thead>
          <tbody>
            {filteredAllocations.map((alloc) => (
              <tr key={alloc.code} className="bg-white dark:bg-dark-card border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4 font-mono font-medium text-gray-700 dark:text-gray-300">{alloc.code}</td>
                <td className="px-6 py-4 font-semibold text-gray-800 dark:text-white">{alloc.title}</td>
                <td className="px-6 py-4 text-center">{alloc.creditUnits}</td>
                <td className="px-6 py-4">
                  <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">
                    {alloc.level}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {alloc.employee ? (
                    <div className="flex items-center">
                      <img className="w-8 h-8 rounded-full mr-3" src={alloc.employee.avatarUrl} alt={alloc.employee.name} />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{alloc.employee.name}</div>
                        <div className="text-xs text-gray-500">{alloc.employee.rank}</div>
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Unassigned</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAllocations.length === 0 && (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          <p>No courses found for {activeLevel}.</p>
        </div>
      )}
    </div>
  );
};

export default CourseAllocationView;