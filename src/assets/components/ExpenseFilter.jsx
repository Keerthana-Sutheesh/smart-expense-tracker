import React, { useState, useEffect } from 'react';
import { useExpenses } from '../context/ExpenseContext';

export default function ExpenseFilter() {
  const { expenses, setFilteredExpenses } = useExpenses();


  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('recent');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');

  
  useEffect(() => {
    let filtered = [...expenses];

 
    if (category !== 'All') {
      filtered = filtered.filter((exp) => exp.category === category);
    }

  
    if (fromDate) {
      filtered = filtered.filter((exp) => new Date(exp.date) >= new Date(fromDate));
    }
    if (toDate) {
      filtered = filtered.filter((exp) => new Date(exp.date) <= new Date(toDate));
    }

    
    if (minAmount) {
      filtered = filtered.filter((exp) => exp.amount >= parseFloat(minAmount));
    }
    if (maxAmount) {
      filtered = filtered.filter((exp) => exp.amount <= parseFloat(maxAmount));
    }

   
    if (sort === 'high') {
      filtered.sort((a, b) => b.amount - a.amount);
    } else if (sort === 'recent') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    else if (sort === 'low') {
      filtered.sort((a, b) => a.amount - b.amount);
    }

    setFilteredExpenses(filtered);
  }, [category, sort, fromDate, toDate, minAmount, maxAmount, expenses, setFilteredExpenses]);

  const clearFilters = () => {
    setCategory('All');
    setSort('recent');
    setFromDate('');
    setToDate('');
    setMinAmount('');
    setMaxAmount('');
  };

  return (
    <div className="bg-white p-4 rounded shadow space-y-4">
     

     
      <div className="grid md:grid-cols-2 gap-3">
   
        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          {['Food', 'Travel', 'Bills', 'Groceries', 'Entertainment', 'Health', 'Others'].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

       
        <select
          className="border p-2 rounded"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="recent">Most Recent</option>
          <option value="high">Highest Amount</option>
           <option value="low">Lowest Amount</option>
        </select>

   
        <input
          type="date"
          className="border p-2 rounded"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />


        <input
          type="date"
          className="border p-2 rounded"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

   
        <input
          type="number"
          placeholder="Min Amount"
          className="border p-2 rounded"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
        />


        <input
          type="number"
          placeholder="Max Amount"
          className="border p-2 rounded"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
        />
      </div>


      <div className="flex justify-between items-center pt-2">
     
        <button
          onClick={clearFilters}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
