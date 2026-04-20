import { useState, useEffect } from 'react';
import Header from './components/Header';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import './App.css';

function App() {
  // Load saved transactions from localStorage when app starts
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  // Add a new transaction
  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  // Save transactions to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Calculate balance
  const balance = transactions.reduce((total, currentItem) => {
    if (currentItem.type === 'income') {
      return total + currentItem.amount;
    } else {
      return total - currentItem.amount;
    }
  }, 0);

  return (
    <div className="app-bg">
      <div className="background-blur blur1"></div>
      <div className="background-blur blur2"></div>

      <div className="container">
        <Header balance={balance} />
        <TransactionForm addTransaction={addTransaction} />
        <TransactionList transactions={transactions} />
      </div>
    </div>
  );
}

export default App;