function TransactionList({
  transactions,
  deleteTransaction,
}) {
  return (
    <div>
      <h2>Transactions</h2>

      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="transaction"
        >
          <div>
            <h4>{transaction.text}</h4>

            <span className="category">
              {transaction.category}
            </span>
          </div>

          <div>
            <strong>
              ₹ {Math.abs(transaction.amount)}
            </strong>

            <button
              onClick={() =>
                deleteTransaction(transaction.id)
              }
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;