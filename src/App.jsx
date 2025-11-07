import React from 'react'
import './App.css'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import { useState, useEffect } from 'react'

function App() {

  const [expenses, setExpenses] = useState( () => {
    const savedExpenses = localStorage.getItem("expenses");
    if(savedExpenses) {
      return JSON.parse(savedExpenses);
    } else {
      return [];
    }
  });

  const total = expenses.reduce( (acc, expense) => acc + expense.amount, 0 );

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  }

  useEffect( () => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  },[expenses]);

  const deleteExpense = (id) => {
    setExpenses( (prev) => prev.filter( (expense) => expense.id !== id ) );
  }

  return (
    <>
      <div className="app-container">
        <h1>💰 Expense Tracker</h1>
        <ExpenseForm onAddExpense={addExpense} />
        <h3 className="total">Total Expense: ₹{total}</h3>
        <ExpenseList expenses = {expenses} onDeleteExpense={deleteExpense}/>
      </div>
    </>
  )
}

export default App
