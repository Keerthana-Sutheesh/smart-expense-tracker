import React, { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";

const categories = [
  { name: "Food", icon: "🍔" },
  { name: "Travel", icon: "✈️" },
  { name: "Bills", icon: "💡" },
  { name: "Groceries", icon: "🛒" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Health", icon: "💊" },
  { name: "Shopping", icon: "🛍️" },
  { name: "Others", icon: "💰" },
];

export default function ExpenseForm() {
  const { addExpense } = useExpenses();
  const [form, setForm] = useState({
    amount: "",
    category: "Food",
    date: "",
    note: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || !form.date) {
      alert("Please enter valid details");
      return;
    }
    addExpense({ ...form, amount: parseFloat(form.amount) });
    setForm({ amount: "", category: "Food", date: "", note: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-blue-50 p-5 rounded-lg shadow-sm"
    >

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          className="flex-1 border border-gray-300 p-2 rounded-md"
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <input
          className="flex-1 border border-gray-300 p-2 rounded-md"
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
      </div>

   
      <div>
        <label className="block text-lg font-medium text-blue-700 mb-2">
         Category
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.name}
              onClick={() => setForm({ ...form, category: cat.name })}
              className={`flex flex-col items-center justify-center border rounded-lg p-3 text-sm font-medium transition ${
                form.category === cat.name
                  ? "bg-blue-100 border-blue-500 text-blue-700"
                  : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <span className="text-2xl mb-1">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>


      <input
        className="w-full border border-gray-300 p-2 rounded-md"
        placeholder="Add a note (optional)"
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />

      
      <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
        Add Expense
      </button>
    </form>
  );
}
