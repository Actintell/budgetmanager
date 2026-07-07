import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function GET(){

const session = await getServerSession(authOptions);


if(!session?.user?.id){
 return new Response("Unauthorized",{status:401});
}


const userId=session.user.id;



const fixedExpenses =
await prisma.fixedExpense.findMany({

where:{
userId
}

});



const budget =
await prisma.budget.findFirst({

where:{
userId
}

});



const incomes =
await prisma.income.findMany({

where:{
userId
}

});



const expenses =
await prisma.expense.findMany({

where:{
userId
}

});



const totalBudget =
(budget?.totalAmount || 0)
+
incomes.reduce(
(sum,i)=>sum+i.amount,
0
);



const spent =
expenses.reduce(
(sum,e)=>sum+e.amount,
0
);



const available =
totalBudget-spent;



const today=new Date();

const day=today.getDate();



const payments=fixedExpenses.map(item=>{


let daysLeft=item.paymentDay-day;


if(daysLeft<0){
 daysLeft+=30;
}



return {

...item,

daysLeft,

warning:
available-item.amount<0

};


});



return Response.json(payments);

}