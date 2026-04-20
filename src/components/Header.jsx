function Header({ balance }) {
  return (
    <div className="header">
      <p className="subtitle">Manage your money beautifully</p>
      <h2>Expense Tracker</h2>

      <div className="balance-card">
        <span>Current Balance</span>
        <h1>₹{balance.toFixed(2)}</h1>
      </div>
    </div>
  );
}

export default Header;