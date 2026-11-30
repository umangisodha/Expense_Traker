import ExpenseForm from "../components/ExpenseForm";
import { useTheme } from "../context/TheameContext";
import "../styles/AddExpensepage.css";


function AddExpensepage (){
    const { theame } = useTheme();
    return (
        <main className={`add-expense-page ${theame}`}>
            <ExpenseForm />
        </main>
    );
}

export default AddExpensepage;
