import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET — все цели накоплений текущего пользователя
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const goals = await prisma.savingsGoal.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return Response.json(goals);
}

// POST — создать новую цель накоплений
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();
  const { title, targetAmount } = body;

  const goal = await prisma.savingsGoal.create({
    data: {
      userId: session.user.id,
      title,
      targetAmount,
    },
  });

  return Response.json(goal);
}