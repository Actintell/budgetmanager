import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function DELETE(
  req: Request,
  context:{
    params: Promise<{id:string}>
  }
){

  const session = await getServerSession(authOptions);


  if(!session?.user?.id){
    return new Response("Unauthorized",{
      status:401
    });
  }


  const {id} = await context.params;



  await prisma.fixedExpense.delete({
    where:{
      id
    }
  });



  return Response.json({
    success:true
  });

}