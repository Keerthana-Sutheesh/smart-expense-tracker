import React, { useMemo, useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function ExpenseChart() {
  const { expenses } = useExpenses();
  const [chartType, setChartType] = useState("pie");


  const data = useMemo(() => {
    const totals = {};
    expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
    });
    return Object.entries(totals).map(([category, amount]) => ({
      category,
      amount,
    }));
  }, [expenses]);

 
  const COLORS = [
    "#60A5FA", // blue
    "#F87171", // red
    "#34D399", // green
    "#FBBF24", // yellow
    "#A78BFA", // violet
    "#F472B6", // pink
    "#93C5FD", // light blue
    "#F59E0B", // orange
    "#10B981", // teal
  ];

  if (!data.length)
    return (
      <div className="mt-6 text-gray-500 text-sm text-center">
        No data available yet
      </div>
    );


  const totalSpent = data.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="mt-6 bg-white p-4 rounded-lg shadow">
 
      <div className="flex justify-center gap-3 mb-4">
        <button
          onClick={() => setChartType("pie")}
          className={`px-3 py-1 rounded-md text-base font-medium ${
            chartType === "pie"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Pie Chart
        </button>
        <button
          onClick={() => setChartType("bar")}
          className={`px-3 py-1 rounded-md text-base font-medium ${
            chartType === "bar"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Bar Chart
        </button>
      </div>

 
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "pie" ? (
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" name="Expense Amount">
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

   
      <div className="mt-6 border-t pt-4">
        <h3 className="text-lg font-semibold text-blue-800 mb-3 text-center">
          Category-wise Total
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-base border border-gray-200 rounded">
            <thead className="bg-blue-50">
              <tr>
                <th className="p-3 text-left font-semibold text-gray-700">
                  Category
                </th>
                <th className="p-3 text-right font-semibold text-gray-700">
                  Amount (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr
                  key={item.category}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3 flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    ></span>
                    {item.category}
                  </td>
                  <td className="p-3 text-right text-gray-800 font-medium">
                    ₹{item.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr className="bg-blue-50 text-blue-800 text-lg font-semibold">
                <td className="p-3">Total Spent:</td>
                <td className="p-3 text-right">
                  ₹{totalSpent.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
