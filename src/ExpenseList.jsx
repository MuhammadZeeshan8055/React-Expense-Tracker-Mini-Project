import React from 'react'
import ExpenseItem from './ExpenseItem'

function ExpenseForm( { expenses, onDeleteExpense } ) {

    if(expenses.length === 0) {
        return <p className="no-expenses">No expenses added yet.</p>
    } 

    return (

        <div className="expense-list">

            { expenses.map( (expense) => (
                <ExpenseItem key={ expense.id } expense={ expense } onDeleteExpense={ onDeleteExpense } />
            ) ) }
            
        </div>

    )
}

export default ExpenseForm