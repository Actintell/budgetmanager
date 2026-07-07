"use client";

import { useEffect, useState } from "react";

export default function ExpensesPage() {

  const [expenses, setExpenses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [note, setNote] = useState("");


  async function loadData() {

    const expensesRes = await fetch("/api/expenses");
    const expensesData = await expensesRes.json();

    const categoriesRes = await fetch("/api/categories");
    const categoriesData = await categoriesRes.json();


    setExpenses(expensesData);
    setCategories(categoriesData);

  }



  useEffect(()=>{

    loadData();

  },[]);




  async function addExpense(){

    if(!amount || !categoryId) return;


    await fetch("/api/expenses",{

      method:"POST",

      headers:{
        "Content-Type":"application/json",
      },

      body:JSON.stringify({

        amount:Number(amount),
        categoryId,
        note,

      }),

    });


    setAmount("");
    setNote("");

    loadData();

  }





  return (

    <div style={styles.page}>


      <h1>
        💸 Expenses
      </h1>



      <div style={styles.form}>


        <input
          placeholder="Amount €"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
          style={styles.input}
        />



        <select

          value={categoryId}

          onChange={(e)=>setCategoryId(e.target.value)}

          style={styles.select}

        >

          <option value="">
            Select category
          </option>



          {
            categories.map(category=>(

              <option

                key={category.id}

                value={category.id}

              >

                {category.name}

              </option>

            ))
          }


        </select>




        <input

          placeholder="Note"

          value={note}

          onChange={(e)=>setNote(e.target.value)}

          style={styles.input}

        />



        <button

          onClick={addExpense}

          style={styles.button}

        >

          Add expense

        </button>



      </div>





      <div style={styles.list}>


        {
          expenses.map((expense)=>(


            <div

              key={expense.id}

              style={styles.item}

            >


              <div style={styles.category}>

                {expense.category?.name || "Other"}

              </div>




              <div style={styles.amount}>

                {expense.amount} €

              </div>





              <div style={styles.note}>

                {expense.note || ""}

              </div>



            </div>


          ))
        }


      </div>



    </div>

  );

}






const styles:any={


page:{
  padding:30,
  minHeight:"100vh",
},



form:{
  background:"var(--card)",
  padding:20,
  borderRadius:16,
  marginTop:20,
  maxWidth:400,
  display:"flex",
  flexDirection:"column",
  gap:10,
},




input:{

  display:"block",

  width:"100%",

  padding:12,

  marginTop:10,

  borderRadius:10,

  border:"1px solid var(--border)",

  background:"white",

  color:"#6b3b50",

  boxSizing:"border-box",

},




select:{


  width:"100%",

  padding:12,

  borderRadius:10,

  border:"1px solid var(--border)",

  background:"white",

  color:"#6b3b50",

  cursor:"pointer",

  boxSizing:"border-box",

},




button:{


  marginTop:15,

  padding:"10px 20px",

  borderRadius:10,

  background:"var(--primary)",

  color:"white",

  border:"none",

  cursor:"pointer",

},




list:{

  marginTop:30,

  display:"flex",

  flexDirection:"column",

  gap:10,

},




item:{

  background:"var(--card)",

  padding:"15px 20px",

  borderRadius:16,

  display:"grid",

  gridTemplateColumns:"1fr 120px 1fr",

  alignItems:"center",

  gap:20,

},









amount:{

  textAlign:"center",

  fontSize:18,

  fontWeight:"bold",

  color:"#f53bad",

},




note:{

  textAlign:"right",

  color:"#b57a91",

  overflow:"hidden",

  textOverflow:"ellipsis",

  whiteSpace:"nowrap",

},


};