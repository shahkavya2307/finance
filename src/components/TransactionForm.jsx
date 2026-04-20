import { useState } from 'react';

function TransactionForm({ addTransaction }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid title and amount");
      return;
    }

    const newTx = {
      id: Date.now().toString(),
      title: title,
      amount: parseFloat(amount),
      type: type
    };

    addTransaction(newTx);

    setTitle('');
    setAmount('');
    setType('expense');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Add New Transaction</h3>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Groceries"
        />
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 500"
        />
      </div>

      <div className="form-group">
        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <button type="submit">+ Add Transaction</button>
    </form>
  );
}

export default TransactionForm;