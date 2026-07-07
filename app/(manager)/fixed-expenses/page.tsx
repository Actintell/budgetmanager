"use client";

import { useEffect, useState } from "react";


export default function FixedExpensesPage() {

  const [expenses, setExpenses] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentDay, setPaymentDay] = useState("");


  async function load(){

    const res = await fetch("/api/fixed-expenses");

    const data = await res.json();

    setExpenses(data);

  }



  useEffect(()=>{
    load();
  },[]);




  async function createExpense(){


    if(!name || !amount || !paymentDay) return;


    await fetch("/api/fixed-expenses",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        name,

        amount:Number(amount),

        paymentDay:Number(paymentDay)

      })

    });



    setName("");
    setAmount("");
    setPaymentDay("");

    load();

  }




  return (

    <div style={styles.page}>


      <h1>
        🧾 Fixed expenses
      </h1>



      <div style={styles.createCard}>
        <input
          style={styles.input}
          placeholder="Expense name"
          value={name}
          onChange={
            e=>setName(e.target.value)
          }
        />



        <input
          style={styles.input}
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={
            e=>setAmount(e.target.value)
          }
        />



        <input
          style={styles.input}
          placeholder="Payment day (1-31)"
          type="number"
          value={paymentDay}
          onChange={
            e=>setPaymentDay(e.target.value)
          }
        />



        <button
          style={styles.button}
          onClick={createExpense}
        >
          Add
        </button>


      </div>






      {
        expenses.map(expense=>(

        <div
        key={expense.id}
        style={styles.card}
        >


        <div>

        <h2>
        🧾 {expense.name}
        </h2>


        <p style={styles.money}>
        {expense.amount} €
        </p>


        <p>
        Payment day: {expense.paymentDay} day
        </p>

        </div>



        <button

        style={styles.deleteButton}

        onClick={async()=>{

        await fetch(
        `/api/fixed-expenses/${expense.id}`,
        {
        method:"DELETE"
        }
        );


        load();

        }}

        >
        🗑
        </button>



        </div>

        ))
        }




    </div>

  );

}






const styles:any={


page:{
padding:30,
minHeight:"100vh",
},



card:{
background:"var(--card)",
padding:20,
borderRadius:16,
marginTop:20,
display:"flex",
justifyContent:"space-between",
alignItems:"center"
},



input:{

display:"block",

width:"100%",

padding:12,

marginTop:10,

borderRadius:10,

border:"none"

},



button:{

marginTop:15,

padding:"10px 20px",

borderRadius:10,

background:"var(--primary)",

color:"white",

border:"none",

cursor:"pointer"

},



money:{

fontSize:24,

fontWeight:"bold"

},

deleteButton:{
background:"#ff1375",
color:"white",
border:"none",
borderRadius:8,
width:35,
height:35,
cursor:"pointer",
fontSize:16
},

createCard:{
background:"var(--card)",

padding:20,

borderRadius:16,

marginTop:20,

maxWidth:400,

display:"flex",

flexDirection:"column",

gap:10

},

};