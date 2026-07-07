import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const budget = await prisma.budget.findFirst({
    where: {
      userId: session.user.id,
    },
  });

  return Response.json(budget);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const { month, totalAmount } = body;

  const existing = await prisma.budget.findFirst({
    where: {
      userId: session.user.id,
      month,
    },
  });

  let result;

  if (existing) {
    result = await prisma.budget.update({
      where: {
        id: existing.id,
      },
      data: {
        totalAmount,
      },
    });
  } else {
    result = await prisma.budget.create({
      data: {
        userId: session.user.id,
        month,
        totalAmount,
        topUps: 0,
      },
    });
  }

  return Response.json(result);
}