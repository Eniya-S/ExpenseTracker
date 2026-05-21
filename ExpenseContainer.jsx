import HIstory from "./HIstory";
import ExpenseForm from "./ExpenseForm";
import BalanceContainer from "./BalanceContainer";
import { useState , useEffect} from "react";
//import {v4 as uid} from "uuid";
// const EXPENSES=[
//     {
//     id:uid(),
//     title:"Expense 1",
//     amount:200,
//     },
//     {
//         id:uid(),
//         title:"Expense 2",
//         amount:-200,
//     },
// ];


const ExpenseContainer=()=>{
    // const [expenses,setExpenses]=useState(EXPENSES)
     const [expenses,setExpenses]=useState([])
    const [itemToEdit,setItemToEdit]=useState(null);

    const fetchExpenses = async() =>{
         try{
            const response = await fetch ("http://localhost:3000/expense");
            const data = await response.json();
            setExpenses(data);
         }catch(error){
            console.error("failed to fetch epenses:",error);
         }
    };
    console.log(expenses);

    useEffect(()=>{
        fetchExpenses(); 
    },[]);


    const addExpense = async(title,amount) =>{
        try{
            const response = await fetch("http://localhost:3000/expense",{
            method :'POST',
            headers:{"Content-type" : 'application/json'},
            body: JSON.stringify({title,amount}),
        });
        if (response.ok){
            const newItem = await response.json();
            setExpenses((prev) => [...prev,newItem]);
        }else{
            console.error("Failed to add expense");
        }
    }catch(error){
        console.log("Error adding expense:",error);
    }
    }


    const deleteExpense =async (id)=>{
        try{
            const response = await fetch(`http://localhost:3000/expense/${id}`,{
                method:"DELETE",
            });
            if(response.ok){
                await fetchExpenses();
            }else{
                console.error("Failed to delete expense");
            }
        }catch(error){
            console.error("Error deleting expenses",error);
        }
    };

    const editExpense = async (id, title, amount) => {
    try {
        const response = await fetch(`http://localhost:3000/expense/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, amount })
        });

        if (response.ok) {
            const updated = await response.json();
            setExpenses((prev) =>
                prev.map((exp) => (exp._id === id ? updated : exp))
            );
            setItemToEdit(null);
        } else {
            console.error("Failed to update expense");
        }
    } catch (error) {
        console.error("Error updating expense:", error);
    }
};



    // console.log('itemToEdit',itemToEdit)
    // const addExpense=(title,amount)=>{
    //     setExpenses([
    //     ...expenses,{
    //         id:expenses.uid,
    //         title,
    //         amount,
    //     }
    // ]);
    // }

    // const deleteExpense=(id)=>{
    // setExpenses(expenses.filter((exp) => exp.id !== id ))
    // }
    // const editExpense = (id,title,amount)=>{
    //     setExpenses(expenses.map((exp)=>{
    //         if(exp.id === id){
    //             return { id,title,amount}
    //         }
    //         else {
    //             return exp
    //         }
    //     }))
    //     setItemToEdit(null);
    // }
    
    return(
        <div className = "expense-container">
            <h1> Expense Tracker</h1>
            <BalanceContainer expenses={expenses}/>
            <ExpenseForm addExpense= {addExpense} itemToEdit={itemToEdit} editExpense={editExpense} setItemToEdit={setItemToEdit}/>
            <HIstory expenses={expenses} deleteExpense={deleteExpense} setItemToEdit={setItemToEdit}/>
        </div>
    )
}
export default ExpenseContainer;