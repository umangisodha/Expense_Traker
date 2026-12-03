import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";
import "../styles/ExpenseForm.css";

export default function ExpenseForm() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    category: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: name === "amount" ? Number(value) : value,
    }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.amount || formData.amount <= 0) {
      nextErrors.amount = "Enter an amount greater than 0";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Description is required";
    }
    if (!formData.date) {
      nextErrors.date = "Date is required";
    }
    if (!formData.category) {
      nextErrors.category = "Select a category";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const newExpense = { ...formData, id: uuidv4() };

    localStorage.setItem("expenses", JSON.stringify([...expenses, newExpense]));
    toast.success("Expense added successfully!");
    navigate("/");
  };

  return (
    <div className={`expenseform ${theme}`}>
      <form onSubmit={handleSubmit} noValidate>
        <h1>Expense Form</h1>
        <input
          type="number"
          name="amount"
          min="0"
          step="0.01"
          placeholder="Enter amount.."
          value={formData.amount}
          onChange={handleChange}
        />
        {errors.amount && <p className="validation">{errors.amount}</p>}

        <input
          type="text"
          name="description"
          placeholder="Enter Description.."
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && (
          <p className="validation">{errors.description}</p>
        )}

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="validation">{errors.date}</p>}

        <label htmlFor="category">Category:</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="food">Food</option>
          <option value="shopping">Shopping</option>
          <option value="Transportation">Transportation</option>
          <option value="education">Education</option>
          <option value="phoneBill">Phone Bill</option>
          <option value="entertainment">Entertainment</option>
        </select>
        {errors.category && <p className="validation">{errors.category}</p>}

        <div className="btn">
          <button type="submit">Add Expense</button>
        </div>
      </form>
    </div>
  );
}
