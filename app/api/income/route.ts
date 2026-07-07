import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function GET() {

  const session = await getServerSession(authOptions);


  if (!session?.user?.id) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }


  const incomes = await prisma.income.findMany({

    where:{
      userId: session.user.id,
    },

    orderBy:{
      date:"desc",
    },

  });


  return Response.json(incomes);
}





export async function POST(req:Request){

  const session = await getServerSession(authOptions);


  if (!session?.user?.id) {
    return Response.json(
      { error:"Unauthorized" },
      {status:401}
    );
  }



  const body = await req.json();


  const income = await prisma.income.create({

    data:{
      userId: session.user.id,
      amount:Number(body.amount),
      note:body.note || null,
    },

  });


  return Response.json(income);

}