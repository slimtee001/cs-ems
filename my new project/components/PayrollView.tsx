
import React, { useState, useMemo } from 'react';
import { PAYROLLS, EMPLOYEES } from '../constants';

const PayrollView: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('July');
  const [selectedYear, setSelectedYear] = useState(2024);

  const getEmployeeInfo = (employeeId: string) => {
    return EMPLOYEES.find(e => e.id === employeeId);
  };

  const filteredPayrolls = useMemo(() => {
    return PAYROLLS.filter(p => p.month === selectedMonth && p.year === selectedYear);
  }, [selectedMonth, selectedYear]);

  const uniqueMonths = [...new Set(PAYROLLS.map(p => p.month))];
  const uniqueYears = [...new Set(PAYROLLS.map(p => p.year))];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-0">Payroll Overview</h2>
        <div className="flex space-x-2">
          <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
            {uniqueMonths.map(month => <option key={month} value={month}>{month}</option>)}
          </select>
          <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
            {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Employee</th>
              <th scope="col" className="px-6 py-3">Base Salary</th>
              <th scope="col" className="px-6 py-3">Allowances</th>
              <th scope="col" className="px-6 py-3">Deductions</th>
              <th scope="col" className="px-6 py-3">Net Salary</th>
              <th scope="col" className="px-6 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayrolls.map((payroll) => {
              const employee = getEmployeeInfo(payroll.employeeId);
              if (!employee) return null;
              return (
                <tr key={payroll.id} className="bg-white dark:bg-dark-card border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="w-8 h-8 rounded-full mr-3" src={employee.avatarUrl} alt={employee.name} />
                      {employee.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">{formatCurrency(payroll.baseSalary)}</td>
                  <td className="px-6 py-4 text-green-600">{formatCurrency(payroll.allowances)}</td>
                  <td className="px-6 py-4 text-red-600">{formatCurrency(payroll.deductions)}</td>
                  <td className="px-6 py-4 font-bold">{formatCurrency(payroll.netSalary)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${
                      payroll.status === 'Paid' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {payroll.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
        {filteredPayrolls.length === 0 && (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                <p>No payroll data available for {selectedMonth} {selectedYear}.</p>
            </div>
        )}
    </div>
  );
};

export default PayrollView;
