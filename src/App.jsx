import React from "react";
import ExpenseForm from "./assets/components/ExpenseForm";
import ExpenseFilter from "./assets/components/ExpenseFilter";
import ExpenseList from "./assets/components/ExpenseList";
import ExpenseChart from "./assets/components/ExpenseChart";
import { ExpenseProvider, useExpenses } from "./assets/context/ExpenseContext";

function TotalExpense() {
  const { totals, expenses } = useExpenses();

  return (
    <div className="flex flex-col sm:flex-row items-right justify-end gap-6 p-4 rounded-lg mb-8">
      <div className="text-xl font-semibold text-blue-700">
        💰 Total Expense: <span className="text-gray-800">₹{totals?.grand?.toLocaleString() || 0}</span>
      </div>
      <div className="text-xl font-semibold text-blue-700">
        🧾 Total Entries: <span className="text-gray-800">{expenses.length}</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <ExpenseProvider>
      <div className="min-h-screen flex items-center justify-center bg-blue-50 p-6">
        <div className="w-full max-w-6xl bg-white rounded-lg p-6">
     
          <header className="text-center mb-4">
            <h1 className="text-4xl font-bold text-blue-700">
              Smart Expense Tracker
            </h1>
          </header>
          <TotalExpense />
          <div className="grid grid-cols-1 lg:grid-cols-8 gap-8">
          
            <div className="lg:col-span-4 flex flex-col gap-8 ">
              <div className="bg-blue-100 rounded-xl p-6 shadow-inner">
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  Add Expenses
                </h2>
                <ExpenseForm />
              </div>

              <div className="bg-blue-100 rounded-xl p-6 shadow-inner">
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  Expense Distribution
                </h2>
                <ExpenseChart />
              </div>
            </div>

            
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="bg-blue-100 rounded-xl p-6 shadow-inner">
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  Filters & Sorting
                </h2>
                <ExpenseFilter />
              </div>

              <div className="bg-blue-100 rounded-xl p-6 shadow-inner">
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  Recent Expenses
                </h2>
                <ExpenseList />
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;
