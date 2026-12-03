import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/ExpenseDetails.css";

function ExpenseDetails() {
  const { id } = useParams();
  const { theme } = useTheme();
  const [expense, setExpense] = useState(null);

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const matchingExpense = savedExpenses.find(
      (item) => String(item.id) === id
    );

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpense(matchingExpense || null);
  }, [id]);

  return (
    <main className={`expense-details ${theme}`}>
      <h1>Expense Details</h1>
      {expense ? (
        <div className="details-card">
          <p>
            <strong>Amount:</strong>
            <span>₹{expense.amount}</span>
          </p>
          <p>
            <strong>Description:</strong>
            <span>{expense.description}</span>
          </p>
          <p>
            <strong>Date:</strong>
            <span>{expense.date}</span>
          </p>
          <p>
            <strong>Category:</strong>
            <span>{expense.category}</span>
          </p>
        </div>
      ) : (
        <p className="details-not-found">Expense not found.</p>
      )}
    </main>
  );
}

export default ExpenseDetails;
