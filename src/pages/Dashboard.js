import React, { useState, useEffect } from "react";
import BalanceCard from "../components/BalanceCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  // Transactions State
  const [transactions, setTransactions] = useState([]);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Search State
  const [search, setSearch] = useState("");

  // Load Data from Local Storage
  useEffect(() => {
    const savedTransactions = JSON.parse(
      localStorage.getItem("transactions")
    );

    if (savedTransactions) {
      setTransactions(savedTransactions);
    }
  }, []);

  // Save Data to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add Transaction
  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  // Search Filter
  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.text
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "container dark" : "container"}>
      {/* Header */}
      <div className="header">
        <h1>💰 Personal Finance Tracker</h1>

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Balance Section */}
      <BalanceCard transactions={transactions} />

      {/* Add Transaction Form */}
      <TransactionForm addTransaction={addTransaction} />

      {/* Expense Chart */}
      <ExpenseChart transactions={transactions} />
      <div className="analytics">
  <div className="analytics-card">
    <h3>Total Transactions</h3>
    <p>{transactions.length}</p>
  </div>

  <div className="analytics-card">
    <h3>Total Income</h3>
    <p>
      ₹{" "}
      {transactions
        .filter((t) => t.amount > 0)
        .reduce((acc, t) => acc + t.amount, 0)}
    </p>
  </div>

  <div className="analytics-card">
    <h3>Total Expense</h3>
    <p>
      ₹{" "}
      {Math.abs(
        transactions
          .filter((t) => t.amount < 0)
          .reduce((acc, t) => acc + t.amount, 0)
      )}
    </p>
  </div>
</div>

      {/* Search Input */}
      <input
        type="text"
        placeholder="🔍 Search transactions..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}

export default Dashboard;