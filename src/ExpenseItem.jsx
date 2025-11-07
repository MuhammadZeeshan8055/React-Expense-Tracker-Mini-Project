function ExpenseItem({ expense, onDeleteExpense }) {
    return (

        <>
            <div className="expense-item">
                <span>{expense.title} </span>
                <span>₹{expense.amount} </span>
                <button onClick={ () => onDeleteExpense(expense.id) }>❌</button>
            </div>
        </>



    );
}

export default ExpenseItem