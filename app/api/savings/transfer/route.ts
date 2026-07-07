import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function POST(req: Request) {

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }


  const body = await req.json();

  const {
    goalId,
    amount
  } = body;


  const userId = session.user.id;


  const goal = await prisma.savingsGoal.findFirst({
    where:{
      id:goalId,
      userId,
    }
  });


  if(!goal){
    return new Response(
      "Goal not found",
      {status:404}
    );
  }



  // увеличиваем накопления
  const updatedGoal =
    await prisma.savingsGoal.update({

      where:{
        id:goalId,
      },

      data:{
        savedAmount:{
          increment:Number(amount)
        }
      }

    });



  // создаём транзакцию

  await prisma.transaction.create({

    data:{

      userId,

      type:"SAVING",

      amount:Number(amount),

      note:`Transfer to goal: ${goal.title}`

    }

  });



  return Response.json(updatedGoal);

}