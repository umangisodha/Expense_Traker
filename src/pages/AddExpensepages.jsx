import ExpenseForm from "../components/ExpenseForm";
import { useTheme } from "../context/ThemeContext";
import "../styles/AddExpensepage.css";

function AddExpensePage() {
    const { theme } = useTheme();
    return (
        <main className={`add-expense-page ${theme}`}>
            <ExpenseForm />
        </main>
    );
}

export default AddExpensePage;
