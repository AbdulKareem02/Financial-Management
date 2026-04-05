import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [transactions, setTransactions] = useState([]);
  const [userRole, setUserRole] = useState("viewer");

  useEffect(() => {
    const storedData = localStorage.getItem("finance_transactions");
    if (storedData) {
      setTransactions(JSON.parse(storedData));
    } else {
      const mockData = [
        {
          id: 1,
          date: "2024-01-15",
          description: "Grocery Shopping",
          amount: 156.5,
          type: "expense",
          category: "Food",
        },
        {
          id: 2,
          date: "2024-01-10",
          description: "Monthly Salary",
          amount: 5000,
          type: "income",
          category: "Income",
        },
        {
          id: 3,
          date: "2024-01-12",
          description: "Netflix Subscription",
          amount: 15.99,
          type: "expense",
          category: "Entertainment",
        },
        {
          id: 4,
          date: "2024-01-08",
          description: "Uber Ride",
          amount: 25.0,
          type: "expense",
          category: "Transport",
        },
        {
          id: 5,
          date: "2024-01-05",
          description: "Freelance Project",
          amount: 800,
          type: "income",
          category: "Income",
        },
        {
          id: 6,
          date: "2024-01-18",
          description: "Electric Bill",
          amount: 85.4,
          type: "expense",
          category: "Utilities",
        },
        {
          id: 7,
          date: "2024-01-20",
          description: "Restaurant Dinner",
          amount: 65.3,
          type: "expense",
          category: "Food",
        },
        {
          id: 8,
          date: "2024-01-22",
          description: "Stock Investment",
          amount: 500,
          type: "expense",
          category: "Investment",
        },
        {
          id: 9,
          date: "2024-01-25",
          description: "Shopping Mall",
          amount: 120.0,
          type: "expense",
          category: "Shopping",
        },
        {
          id: 10,
          date: "2024-01-28",
          description: "Doctor Visit",
          amount: 75.0,
          type: "expense",
          category: "Healthcare",
        },
        {
          id: 11,
          date: "2024-02-01",
          description: "Rent Payment",
          amount: 1200,
          type: "expense",
          category: "Utilities",
        },
        {
          id: 12,
          date: "2024-02-05",
          description: "Bonus",
          amount: 1000,
          type: "income",
          category: "Income",
        },
      ];
      setTransactions(mockData);
      localStorage.setItem("finance_transactions", JSON.stringify(mockData));
    }
  }, []);

  const addTransaction = (newTransaction) => {
    if (userRole === "admin") {
      const updated = [{ ...newTransaction, id: Date.now() }, ...transactions];
      setTransactions(updated);
      localStorage.setItem("finance_transactions", JSON.stringify(updated));
      return true;
    }
    return false;
  };

  const deleteTransaction = (id) => {
    if (userRole === "admin") {
      const updated = transactions.filter((t) => t.id !== id);
      setTransactions(updated);
      localStorage.setItem("finance_transactions", JSON.stringify(updated));
      return true;
    }
    return false;
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="app">
      <Header
        userRole={userRole}
        setUserRole={setUserRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <main className="main-content">
        {activeTab === "dashboard" && (
          <Dashboard
            transactions={transactions}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
          />
        )}
        {activeTab === "transactions" && (
          <Transactions
            transactions={transactions}
            onDelete={deleteTransaction}
            onAdd={addTransaction}
            userRole={userRole}
          />
        )}
      </main>
    </div>
  );
}

export default App;
