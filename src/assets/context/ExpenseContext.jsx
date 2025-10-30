
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ExpenseContext = createContext();
const LOCAL_KEY = "expenses_v3";

const predefinedCategories = [
    "Food",
    "Travel",
    "Bills",
    "Groceries",
    "Entertainment",
    "Health",
    "Shopping",
    "Others",
];

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState([]);



    useEffect(() => {
        setFilteredExpenses(expenses);
    }, [expenses]);
    const [filters, setFilters] = useState({
        category: "All",
        dateFrom: "",
        dateTo: "",
        minAmount: "",
        maxAmount: "",
        search: "",
        sortBy: "recent",
    });


    useEffect(() => {
        const saved = localStorage.getItem(LOCAL_KEY);
        if (saved) setExpenses(JSON.parse(saved));
    }, []);


    useEffect(() => {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(expenses));
    }, [expenses]);


    const addExpense = (exp) => {
        setExpenses((prev) => [{ id: Date.now(), ...exp }, ...prev]);
    };


    const deleteExpense = (id) => {
        setExpenses((prev) => prev.filter((e) => e.id !== id));
    };


    const [filteredExpenses, setFilteredExpenses] = useState([]);

    useEffect(() => {
        setFilteredExpenses(expenses);
    }, [expenses]);


    const totals = useMemo(() => {
        const byCat = {};
        let grand = 0;
        for (const cat of predefinedCategories) byCat[cat] = 0;

        for (const e of expenses) {
            const cat = predefinedCategories.includes(e.category)
                ? e.category
                : "Others";
            byCat[cat] = (byCat[cat] || 0) + Number(e.amount);
            grand += Number(e.amount);
        }

        return { byCat, grand };
    }, [expenses]);


    const chartData = useMemo(() => {
        const labels = Object.keys(totals.byCat).filter(
            (cat) => totals.byCat[cat] > 0
        );
        const data = labels.map((cat) => totals.byCat[cat]);

        return {
            labels,
            datasets: [
                {
                    label: "Expense Distribution",
                    data,
                    backgroundColor: [
                        "#60A5FA",
                        "#F87171",
                        "#34D399",
                        "#FBBF24",
                        "#A78BFA",
                        "#F472B6",
                        "#93C5FD",
                    ],
                    borderWidth: 1,
                },
            ],
        };
    }, [totals]);

    return (
        <ExpenseContext.Provider value={{
            expenses,
            addExpense,
            deleteExpense,
            filteredExpenses,
            setFilteredExpenses,
            totals
        }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenses = () => useContext(ExpenseContext);
