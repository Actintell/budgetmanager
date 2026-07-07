import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function DELETE(
  req: Request,
  context: { params: Promise<{ id:string }> }
){

  const session = await getServerSession(authOptions);


  if(!session?.user?.id){

    return new Response("Unauthorized", {
      status:401
    });

  }


  const { id } = await context.params;



  const goal = await prisma.savingsGoal.findFirst({

    where:{
      id,
      userId:session.user.id
    }

  });



  if(!goal){

    return new Response(
      "Goal not found",
      {
        status:404
      }
    );

  }



  await prisma.savingsGoal.delete({

    where:{
      id
    }

  });



  return Response.json({
    success:true
  });


}