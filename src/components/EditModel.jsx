import { useState } from "react";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";
import "../styles/EditModel.css";

function EditModel({ editId, onClose, onUpdate }) {
  const { theme } = useTheme();
  const [formData, setFormData] = useState(() => {
    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const expense = expenses.find(
      (item) => String(item.id) === String(editId)
    );

    return {
      id: editId,
      amount: expense?.amount ?? "",
      description: expense?.description ?? "",
      date: expense?.date ?? "",
      category: expense?.category ?? "",
    };
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: name === "amount" ? Number(value) : value,
    }));
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const updatedExpenses = expenses.map((item) =>
      String(item.id) === String(editId) ? formData : item
    );

    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
    toast.success("Expense updated successfully!");
    onUpdate();
    onClose();
  };

  return (
    <div className={`model ${theme}`} onClick={onClose}>
      <div
        className={`form-box ${theme}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-expense-title"
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={handleUpdate}>
          <h1 id="edit-expense-title">Edit Expense</h1>
          <input
            type="number"
            name="amount"
            min="0.01"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Amount"
            required
          />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <label htmlFor="edit-category">Category:</label>
          <select
            name="category"
            id="edit-category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="Transportation">Transportation</option>
            <option value="education">Education</option>
            <option value="phoneBill">Phone Bill</option>
            <option value="entertainment">Entertainment</option>
          </select>
          <div className="model-btn">
            <button type="submit" className="edit">
              Update
            </button>
            <button type="button" className="cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModel;
