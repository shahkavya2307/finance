function TransactionList({ transactions }) {
  return (
    <div className="list">
      <h3>Transaction History</h3>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions yet</p>
          <span>Add your first income or expense above ✨</span>
        </div>
      ) : (
        <ul>
          {transactions.map((transaction) => (
            <li key={transaction.id} className={`transaction-item ${transaction.type}`}>
              <div>
                <p className="tx-title">{transaction.title}</p>
                <small className="tx-type">{transaction.type}</small>
              </div>

              <span className="tx-amount">
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;