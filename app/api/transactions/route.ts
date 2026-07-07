import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


// получить историю операций
export async function GET() {

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }


  const transactions = await prisma.transaction.findMany({
    where:{
      userId: session.user.id,
    },
    orderBy:{
      createdAt:"desc",
    },
  });


  return Response.json(transactions);

}
export async function POST(req:Request){

  const session = await getServerSession(authOptions);

  if(!session?.user?.id){
    return new Response("Unauthorized",{status:401});
  }


  const body = await req.json();

  const {
    type,
    amount,
    note
  } = body;


  const transaction =
    await prisma.transaction.create({

      data:{
        userId:session.user.id,
        type,
        amount,
        note,
      }

    });


  return Response.json(transaction);

}