import { useState } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (description.trim() === '' || amount === '') {
      alert('Please fill in both fields!')
      return
    }

    const newExpense = {
      id: Date.now(),
      description: description,
      amount: parseFloat(amount)
    }

    setExpenses([...expenses, newExpense])
    
    // Clear the form
    setDescription('')
    setAmount('')
  }

  return (
    <div className="App">
      <h1>💰 Expense Tracker</h1>
      
      <form onSubmit={handleSubmit} className="expense-form">
        <input
          type="text"
          placeholder="Description (e.g., Coffee)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        
        <button type="submit">Add Expense</button>
      </form>

      <div className="expense-list">
        <h2>Your Expenses</h2>
        {expenses.map((expense) => (
          <div key={expense.id} className="expense-item">
            <span>{expense.description}</span>
            <span>${expense.amount.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App