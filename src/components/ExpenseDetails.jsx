import {useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import '../styles/ExpenseDetails.css'
import { useTheme } from "../context/TheameContext";

function ExpenseDetails(){
     const { theame } = useTheme();
     const {id} =useParams();
    const [expense, setExpense] =useState(null);
      
    useEffect(() =>{
        const expense = JSON.parse(localStorage.getItem('expenses')|| '[]');
        const savedExpenses =expense.find((item) => String(item.id) === id);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setExpense(savedExpenses || null);
    },[id] );
   return(
   <>
               <div className={`expense-details ${theame}`}>
                 <h1>Expense Details</h1>

                 <div className="details-card">
                    <p><strong>Amount:</strong> {expense?.amount}</p>
                    <p><strong>Description:</strong> {expense?.description}</p>
                    <p><strong>Date:</strong> {expense?.date}</p>
                    <p><strong>Category:</strong> {expense?.category}</p>
                 </div>
               </div>
   </>)

}

export default ExpenseDetails;





