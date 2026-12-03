import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";
import "../styles/ExpenseList.css";
import ConformationModel from "./ConformationModel";
import EditModel from "./EditModel";

export default function ExpenseList() {
  const { theme } = useTheme();
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteExpense, setDeleteExpense] = useState(null);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const loadExpenses = () => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    setExpenses(savedExpenses);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadExpenses();
  }, []);

  const totalAmount = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const handleDelete = (id) => {
    const updatedExpenses = expenses.filter(
      (item) => String(item.id) !== String(id)
    );
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
    setExpenses(updatedExpenses);
    setDeleteExpense(null);
    toast.success("Expense deleted successfully!");
  };

  const filteredExpenses = expenses.filter((item) => {
    const matchesCategory = filter === "all" || item.category === filter;
    const matchesSearch = String(item.description || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className={`ExpenseList ${theme}`}>
        <div className="list-search">
          <div>
            <h1>Your expenses</h1>
            <p className="list-help">
              Search, edit, or remove an expense below.
            </p>
          </div>
          <div>
            <select
              aria-label="Filter expenses by category"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="all">All categories</option>
              <option value="food">Food</option>
              <option value="shopping">Shopping</option>
              <option value="Transportation">Transportation</option>
              <option value="education">Education</option>
              <option value="phoneBill">Phone Bill</option>
              <option value="entertainment">Entertainment</option>
            </select>
            <input
              type="search"
              aria-label="Search expenses"
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Description</th>
              <th>Date</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.amount}</td>
                  <td>{expense.description}</td>
                  <td>{expense.date}</td>
                  <td>{expense.category}</td>
                  <td className="table-actions">
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => setDeleteExpense(expense)}
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => setEditId(expense.id)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-readmore"
                      onClick={() =>
                        navigate(`/expenseDetails/${expense.id}`)
                      }
                    >
                      Read More
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No Expenses Found
                </td>
              </tr>
            )}
            <tr className="expense-total">
              <td colSpan="5">Total: {totalAmount}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {deleteExpense !== null && (
        <ConformationModel
          title="Delete Expense"
          message="Are you sure you want to delete this expense?"
          confirmText="Delete"
          cancelText="Cancel"
          onCancel={() => setDeleteExpense(null)}
          onConfirm={() => handleDelete(deleteExpense.id)}
        />
      )}

      {editId !== null && (
        <EditModel
          editId={editId}
          onClose={() => setEditId(null)}
          onUpdate={loadExpenses}
        />
      )}
    </>
  );
}
