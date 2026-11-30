import ExpenseList from "../components/ExpenseList";
import { useTheme } from "../context/TheameContext";
import '../styles/Homepage.css'


export default function Homepage(){
    const {theame}=useTheme();

return(
<>
<div className={`home-page ${theame}`}>
    <ExpenseList />
</div>
</>)};
