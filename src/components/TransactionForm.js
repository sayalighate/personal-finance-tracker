import React, { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) {
      alert("Please fill all fields");
      return;
    }

    const finalAmount =
      type === "expense"
        ? -Math.abs(amount)
        : Math.abs(amount);

    const transaction = {
      id: Date.now(),
      text,
      amount: Number(finalAmount),
      type,
      category,
    };

    addTransaction(transaction);

    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {/* Description */}
      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Amount */}
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      {/* Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="select-type"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="select-type"
      >
        <option>Food</option>
        <option>Shopping</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Salary</option>
        <option>Entertainment</option>
      </select>

      {/* Button */}
      <button>Add Transaction</button>
    </form>
  );
}

export default TransactionForm;