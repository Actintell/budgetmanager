import { prisma } from "@/lib/prisma";

export async function GET() {

  const userId = "cmrajxw9j0002vug8rge47t8k";


  const expenses =
    await prisma.expense.findMany({
      where:{ userId },
      include:{
        category:true
      },
      orderBy:{
        date:"desc"
      },
      take:10
    });



  const incomes =
    await prisma.income.findMany({
      where:{ userId },
      orderBy:{
        date:"desc"
      },
      take:10
    });



  const transactions = [

    ...expenses.map(e=>({
      id:e.id,
      type:"expense",
      title:e.category?.name || "Other",
      note:e.note,
      amount:e.amount,
      date:e.date
    })),


    ...incomes.map(i=>({
      id:i.id,
      type:"income",
      title:"Income",
      note:i.note,
      amount:i.amount,
      date:i.date
    }))

  ]
  .sort(
    (a,b)=>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  )
  .slice(0,10);



  return Response.json(transactions);

}