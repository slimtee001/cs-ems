
import React from 'react';
import { Employee, EmployeeStatus, AcademicRecord, RecordType } from '../types';
import { RECORDS } from '../constants';
import { ArrowLeftIcon } from './Icons';

interface EmployeeProfileProps {
  employee: Employee;
  onBack: () => void;
}

const getStatusBadgeStyle = (status: EmployeeStatus) => {
  switch (status) {
    case EmployeeStatus.Active: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case EmployeeStatus.OnLeave: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case EmployeeStatus.Sabbatical: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    case EmployeeStatus.Retired: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getRecordIcon = (type: RecordType) => {
    const baseClass = "w-6 h-6 mr-3";
    switch (type) {
        case RecordType.Publication: return <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.495-9.166a5.495 5.495 0 1010.99 0 5.495 5.495 0 00-10.99 0z"/></svg>;
        case RecordType.Conference: return <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
        case RecordType.CourseTaught: return <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
        default: return <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
    }
};


const EmployeeProfile: React.FC<EmployeeProfileProps> = ({ employee, onBack }) => {
  const employeeRecords = RECORDS.filter(r => r.employeeId === employee.id);

  return (
    <div>
        <button onClick={onBack} className="flex items-center mb-6 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-secondary dark:hover:text-primary">
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Back to Employee List
        </button>

        <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8">
                    <div className="flex-shrink-0 mb-6 md:mb-0">
                        <img className="w-32 h-32 rounded-full ring-4 ring-primary dark:ring-primary" src={employee.avatarUrl} alt={employee.name} />
                    </div>
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{employee.name}</h2>
                        <p className="text-xl text-secondary dark:text-primary font-medium">{employee.rank}</p>
                        <p className="text-md text-gray-500 dark:text-gray-400 mt-1">{employee.department} Department</p>
                        <span className={`mt-4 inline-block px-3 py-1 font-semibold leading-tight rounded-full text-sm ${getStatusBadgeStyle(employee.status)}`}>
                            {employee.status}
                        </span>
                    </div>
                </div>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
                    <p><strong>Email:</strong> <a href={`mailto:${employee.email}`} className="text-secondary dark:text-primary hover:underline">{employee.email}</a></p>
                    <p><strong>Phone:</strong> {employee.phone}</p>
                    <p><strong>Employee ID:</strong> {employee.id}</p>
                </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Academic Records</h3>
                {employeeRecords.length > 0 ? (
                    <ul className="space-y-4">
                        {employeeRecords.map((record: AcademicRecord) => (
                            <li key={record.id} className="flex items-start p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                                <div className="text-secondary dark:text-primary flex-shrink-0">{getRecordIcon(record.type)}</div>
                                <div>
                                    <p className="font-bold text-gray-800 dark:text-gray-200">{record.title}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{record.description}</p>
                                    <p className="text-xs text-gray-500 mt-1">{record.date} • <span className="font-semibold">{record.type}</span></p>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">No academic records found for this employee.</p>
                )}
            </div>
        </div>
    </div>
  );
};

export default EmployeeProfile;