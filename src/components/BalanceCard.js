function BalanceCard({ transactions }) {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div>
      {/* Total Balance */}
      <div className="balance-card">
        <h2>Total Balance</h2>
        <h1>₹ {total}</h1>
      </div>

      {/* Income & Expense */}
      <div className="summary">
        <div className="income">
          <h3>Income</h3>
          <p>₹ {income}</p>
        </div>

        <div className="expense">
          <h3>Expense</h3>
          <p>₹ {Math.abs(expense)}</p>
        </div>
      </div>
    </div>
  );
}

export default BalanceCard;