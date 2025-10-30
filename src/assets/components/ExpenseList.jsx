import React from 'react';
import { useExpenses } from '../context/ExpenseContext';

export default function ExpenseList() {

  const { filteredExpenses, deleteExpense } = useExpenses();

  return (
    <div className="bg-white p-4 rounded shadow space-y-4">
      {filteredExpenses.length === 0 ? (
        <p className="text-gray-500 text-base text-center py-6 border rounded">
          No expenses found matching your filters.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-base border border-gray-200 rounded">
            <thead className="bg-blue-50">
              <tr>
                <th className="p-3 text-left font-semibold text-gray-700">Date</th>
                <th className="p-3 text-left font-semibold text-gray-700">Category</th>
                <th className="p-3 text-left font-semibold text-gray-700">Note</th>
                <th className="p-3 text-right font-semibold text-gray-700">Amount (₹)</th>
                <th className="p-3 text-center font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="border-b hover:bg-blue-50 transition">
                  <td className="p-3">{exp.date}</td>
                  <td className="p-3">{exp.category}</td>
                  <td className="p-3 text-gray-600">{exp.note || '-'}</td>
                  <td className="p-3 text-right font-medium text-gray-800">
                    ₹{exp.amount.toFixed(2)}
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => deleteExpense(exp.id)}
                      className="text-red-500 hover:text-red-700 transition"
                      title="Delete Expense"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      
    </div>
  );
}
