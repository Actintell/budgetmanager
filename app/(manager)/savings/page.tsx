"use client";

import { useEffect, useState } from "react";


export default function SavingsPage(){

  const [goals,setGoals]=useState<any[]>([]);

  const [title,setTitle]=useState("");
  const [amount,setAmount]=useState("");

  const [showTransfer,setShowTransfer]=useState(false);
  const [selectedGoal,setSelectedGoal]=useState<any>(null);
  const [transferAmount,setTransferAmount]=useState("");



  async function load(){

    const res = await fetch("/api/savings");

    const data = await res.json();

    setGoals(data);

  }



  useEffect(()=>{

    load();

  },[]);




  async function createGoal(){

    if(!title || !amount) return;


    await fetch("/api/savings",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({

        title,

        targetAmount:Number(amount)

      })

    });



    setTitle("");

    setAmount("");

    load();

  }





  async function transferMoney(){

    if(!transferAmount || !selectedGoal)
      return;



    const res = await fetch(
      "/api/savings/transfer",
      {

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },


      body:JSON.stringify({

        goalId:selectedGoal.id,

        amount:Number(transferAmount)

      })

    });



    if(res.ok){

      setTransferAmount("");

      setSelectedGoal(null);

      setShowTransfer(false);

      load();

    }

  }






  async function deleteGoal(id:string){

    await fetch(
      `/api/savings/${id}`,
      {
        method:"DELETE"
      }
    );


    load();

  }





return (

<div style={styles.page}>


<h1>
🏦 Savings goals
</h1>




<div style={styles.createCard}>






<input
style={styles.input}
placeholder="Goal name"
value={title}
onChange={e=>setTitle(e.target.value)}
/>



<input
style={styles.input}
placeholder="Target amount €"
type="number"
value={amount}
onChange={e=>setAmount(e.target.value)}
/>



<button
style={styles.button}
onClick={createGoal}
>
Create goal
</button>


</div>







{
goals.map(goal=>{


const percent =
goal.targetAmount > 0
?
(goal.savedAmount / goal.targetAmount) * 100
:
0;



return (

<div
key={goal.id}
style={styles.card}
>



<div style={styles.goalContent}>


<h2>
{goal.title}
</h2>



<p style={styles.money}>

{goal.savedAmount} €
/
{goal.targetAmount} €

</p>




<div style={styles.bar}>


<div

style={{
...styles.fill,
width:`${Math.min(percent,100)}%`
}}

/>


</div>



<p>
{percent.toFixed(0)}% completed
</p>





<button

style={styles.button}

onClick={()=>{

setSelectedGoal(goal);

setShowTransfer(true);

}}

>

Transfer money

</button>



</div>





<button

style={styles.deleteButton}

onClick={()=>deleteGoal(goal.id)}

>

🗑

</button>




</div>


)


})

}








{
showTransfer && selectedGoal && (

<div style={styles.overlay}>


<div style={styles.modal}>


<h2>
Transfer to
</h2>


<h3>
{selectedGoal.title}
</h3>




<input

style={styles.input}

type="number"

placeholder="Amount €"

value={transferAmount}

onChange={e=>setTransferAmount(e.target.value)}

/>





<button

style={styles.button}

onClick={transferMoney}

>

Transfer

</button>





<button

style={styles.cancel}

onClick={()=>{

setShowTransfer(false);

setSelectedGoal(null);

}}

>

Cancel

</button>




</div>


</div>


)

}




</div>


)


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



goalContent:{

flex:1

},




input:{

display:"block",

width:"100%",

padding:12,

marginTop:10,

borderRadius:10,

border:"none",

color:"white"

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





deleteButton:{

color:"white",

border:"none",

borderRadius:8,

width:40,

height:200,

cursor:"pointer",

fontSize:18,

marginLeft:15

},




cancel:{

marginTop:10,

padding:"10px 20px",

borderRadius:10,

background:"#374151",

color:"white",

border:"none",

cursor:"pointer"

},





money:{

fontSize:18,

fontWeight:"bold"

},





bar:{

height:10,

background:"#374151",

borderRadius:10,

overflow:"hidden"

},





fill:{

height:"100%",

background:"#3b82f6"

},





overlay:{

position:"fixed",

top:0,

left:0,

right:0,

bottom:0,

background:"rgba(0,0,0,.6)",

display:"flex",

alignItems:"center",

justifyContent:"center"

},





modal:{

background:"#111827",

padding:25,

borderRadius:20,

width:350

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