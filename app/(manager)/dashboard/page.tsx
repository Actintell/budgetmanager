"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { useEffect, useState } from "react";



export default function DashboardPage() {
  const COLORS = [
    "#3b82f6",
    "#22c55e",
    "#ef4444",
    "#eab308",
    "#a855f7",
    "#06b6d4",
    "#f97316",
    "#ec4899",
  ];
  const [data, setData] = useState<any>(null);
  const [charts, setCharts] = useState<any>(null);
  const [recent, setRecent] = useState<any[]>([]);
  const [payments,setPayments]=useState<any[]>([]);
  const [showIncome, setShowIncome] = useState(false);
  const [incomeAmount, setIncomeAmount] = useState("");
  const [incomeNote, setIncomeNote] = useState("");

  useEffect(() => {

    fetch("/api/analytics/daily-limit")
      .then(res => res.json())
      .then(setData);


    fetch("/api/analytics/charts")
      .then(res => res.json())
      .then(setCharts);


    fetch("/api/analytics/recent-expenses")
      .then(res => res.json())
      .then(setRecent);

    fetch("/api/analytics/upcoming-payments")
      .then(res=>res.json())
      .then(setPayments);

  }, []);



  if (!data) {
    return (
      <div style={styles.loading}>
        Loading...
      </div>
    );
  }



  const spentPercent =
    data.totalBudget > 0
      ? (data.spent / data.totalBudget) * 100
      : 0;


  async function addIncome() {

    if (!incomeAmount) return;


    await fetch("/api/income", {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        amount:Number(incomeAmount),
        note:incomeNote,
      }),
    });


    setIncomeAmount("");
    setIncomeNote("");
    setShowIncome(false);


    fetch("/api/analytics/daily-limit")
      .then(res=>res.json())
      .then(setData);


    fetch("/api/analytics/charts")
      .then(res=>res.json())
      .then(setCharts);

  }
  return (

    <div style={styles.page}>


      <h1 style={styles.title}>
        🏦 My Finance
      </h1>


      {/* MAIN CARD */}

      <div style={styles.heroCard}>

      <div style={styles.balanceHeader}>

      <div>

      <p style={styles.smallText}>
      Available balance
      </p>


      <h2 style={styles.bigNumber}>
      {data.available.toFixed(2)} €
      </h2>

      </div>


      <button
      style={styles.topUpButton}
      onClick={()=>{
      setShowIncome(true);
      }}
      >
      + Пополнить
      </button>


      </div>



        <div style={styles.progressBar}>

          <div
            style={{
              ...styles.progressFill,
              width:`${Math.min(spentPercent,100)}%`
            }}
          />

        </div>


        <p style={styles.caption}>
        Spent {data.spent} € · Budget {data.totalBudget} €
        </p>


      </div>





      {/* CARDS */}

      <div style={styles.grid}>


        <Card 
          title="💰 Total Budget"
          value={`${data.totalBudget} €`}
        />

        <Card
          title="💵 Income"
          value={`${data.incomeTotal} €`}
          highlight
        />

        <Card
          title="💸 Spent"
          value={`${data.spent} €`}
          danger
        />


        <Card
          title="🧾 Fixed Costs"
          value={`${data.fixedTotal} €`}
        />


        <Card
          title="🏦 Savings"
          value={`${data.savedTotal} €`}
          highlight
        />


        <Card
          title="📦 Available"
          value={`${data.available} €`}
          highlight
        />


        <Card
          title="📆 Days Left"
          value={`${data.daysLeft}`}
        />


      </div>





      {/* RECENT EXPENSES */}


      <div style={styles.section}>


        <h2>
          💳 Recent transactions
        </h2>



        <div style={styles.transactions}>


          {recent.map((expense)=>(

            <div
              key={expense.id}
              style={styles.transaction}
            >


              <div>

                <b>
                  {expense.category?.name || "Other"}
                </b>


                <div style={styles.note}>
                  {expense.note}
                </div>


              </div>


              <div
              style={{
                ...styles.money,
                color:
                  expense.type==="income"
                  ? "#22c55e"
                  : "#ef4444"
              }}
              >
              {
              expense.type==="income"
              ? "+"
              : "-"
              }
              {expense.amount} €
              </div>


            </div>

          ))}


        </div>


      </div>


      {/* UPCOMING PAYMENTS */}

      <div style={styles.section}>

        <h2>
          🧾 Upcoming payments
        </h2>

        {payments.map((payment) => (

          <div
            key={payment.id}
            style={styles.transaction}
          >

            <div>

              <b>
                {payment.name}
              </b>

              <div style={styles.note}>
                in {payment.daysLeft} days
              </div>

            </div>

            <div>

              <div style={styles.money}>
                -{payment.amount} €
              </div>

              {payment.warning && (

                <div
                  style={{
                    color:"#ef4444",
                    fontSize:12
                  }}
                >
                  ⚠️ Not enough money
                </div>

              )}

            </div>

          </div>

        ))}

      </div>



      {/* CHARTS */}


      {charts && (

        <div style={styles.analytics}>


          <h2>
            📊 Analytics
          </h2>



          <div style={styles.chartGrid}>


            <div style={styles.chartCard}>


              <h3 style={styles.chartTitle}>
              Expenses by Category
              </h3>



              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>


                  <Pie
                    data={charts.categoryData}
                    dataKey="amount"
                    nameKey="category"
                    outerRadius={100}
                    label
                  >

                    {
                      charts.categoryData.map(
                        (_:any,index:number)=>(
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        )
                      )
                    }


                  </Pie>


                  <Tooltip/>

<div style={styles.card}></div>
                </PieChart>


              </ResponsiveContainer>


            </div>






            <div style={styles.chartCard}>


              <h3>
                Budget vs Spent
              </h3>



              <ResponsiveContainer
                width="100%"
                height={300}
              >


                <BarChart data={charts.budgetData}>


                  <CartesianGrid/>


                  <XAxis dataKey="name"/>


                  <YAxis/>


                  <Tooltip/>


                  <Bar dataKey="value"/>


                </BarChart>


              </ResponsiveContainer>


            </div>



          </div>



        </div>

      )}


      {showIncome && (

      <div style={styles.modalOverlay}>


      <div style={styles.modal}>


      <h2>
      Balance replenishment
      </h2>


      <input
      style={styles.input}
      placeholder="Сумма"
      type="number"
      value={incomeAmount}
      onChange={(e)=>setIncomeAmount(e.target.value)}
      />


      <input
      style={styles.input}
      placeholder="Например: Зарплата"
      value={incomeNote}
      onChange={(e)=>setIncomeNote(e.target.value)}
      />


      <div style={styles.modalButtons}>


      <button
      style={styles.saveButton}
      onClick={addIncome}
      >
      Добавить
      </button>


      <button
      style={styles.cancelButton}
      onClick={()=>setShowIncome(false)}
      >
      Отмена
      </button>


      </div>


      </div>


      </div>

      )}
    </div>

  );

}




function Card({
 title,
 value,
 highlight,
 danger
}:{
 title:string;
 value:string;
 highlight?:boolean;
 danger?:boolean;
}){


return (

<div
style={{
...styles.card,
borderLeft:
highlight
?"4px solid #3b82f6"
:
danger
?"4px solid #c40373"
:
"4px solid transparent"
}}
>


<p style={styles.cardTitle}>
{title}
</p>


<p
style={{
...styles.cardValue,
color:
highlight
?"#ff5f96"
:
danger
?"#e63b78"
:
"#fff"
}}
>

{value}

</p>


</div>

)

}





const styles:any={


page:{
padding:30,
fontFamily:"Arial, Helvetica, sans-serif",
background:"var(--background)",
minHeight:"100vh",
color:"var(--text-main)"
},


loading:{
padding:40
},


title:{
fontSize:28,
fontWeight:"bold",
marginBottom:20
},

balanceHeader:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
},


topUpButton:{
background:"#ff8fb5",
color:"white",
padding:"12px 24px",
borderRadius:14,
border:"none",
fontWeight:"bold",
cursor:"pointer",
boxShadow:"0 6px 15px rgba(255,143,181,.3)",
},

heroCard:{
background:"linear-gradient(135deg,#fff8fb,#ffe7f1)",
padding:28,
borderRadius:24,
marginBottom:25,
border:"1px solid #ffd3e2",
boxShadow:"0 10px 30px rgba(235,170,195,.25)",
},

smallText:{
color:"#94a3b8"
},


bigNumber:{
fontSize:36
},


progressBar:{
height:10,
background:"#ffe5ef",
borderRadius:999,
overflow:"hidden",
marginTop:15,
},


progressFill:{
height:"100%",
background:"linear-gradient(90deg,#ff8fb5,#ff5f96)",
borderRadius:999,
},

caption:{
color:"#94a3b8",
fontSize:12
},


grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",
gap:12
},


card:{
background:"#fffafb",
padding:18,
borderRadius:18,
border:"1px solid #ffd7e5",
boxShadow:"0 6px 15px rgba(238,170,195,.15)",
},

cardTitle:{
color:"#9ca3af",
fontSize:12
},


cardValue:{
fontSize:20,
fontWeight:"bold"
},


section:{
marginTop:30
},


transactions:{
display:"flex",
flexDirection:"column",
gap:10,
marginTop:15
},


transaction:{
background:"#fffafb",
border:"1px solid #ffdbe7",
padding:18,
borderRadius:18,
display:"flex",
justifyContent:"space-between",
alignItems:"center",
boxShadow:"0 4px 10px rgba(238,170,195,.12)",
},


note:{
fontSize:12,
color:"#94a3b8"
},


money:{
color:"#c40373",
fontWeight:"bold"
},


analytics:{
marginTop:30
},


chartGrid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(350px,1fr))",
gap:20
},


chartCard:{
background:"#fffafb",
padding:25,
borderRadius:22,
border:"1px solid #ffd9e7",
boxShadow:"0 8px 18px rgba(236,170,195,.15)",
},

modalOverlay:{
position:"fixed",
top:0,
left:0,
right:0,
bottom:0,
background:"rgba(0,0,0,.6)",
display:"flex",
justifyContent:"center",
alignItems:"center",
},


modal:{
background:"#111827",
padding:25,
borderRadius:20,
width:350,
},


input:{
width:"100%",
padding:12,
marginTop:12,
borderRadius:10,
border:"none",
background:"#1f2937",
color:"white",
},


modalButtons:{
display:"flex",
gap:10,
marginTop:20,
},


saveButton:{
background:"#22c55e",
border:"none",
padding:"10px 20px",
borderRadius:10,
color:"white",
cursor:"pointer",
},


cancelButton:{
background:"#374151",
border:"none",
padding:"10px 20px",
borderRadius:10,
color:"white",
cursor:"pointer",
},

chartTitle:{
fontSize:20,
fontWeight:700,
color:"#8b4961",
marginBottom:15,
},

};