import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET — обязательные расходы
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const expenses = await prisma.fixedExpense.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      name: "asc",
    },
  });

  return Response.json(expenses);
}


// POST — добавить обязательный расход
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();

  const { name, amount, paymentDay } = body;

  const expense = await prisma.fixedExpense.create({
    data: {
      userId: session.user.id,
      name,
      amount,
      paymentDay,
    },
  });

  return Response.json(expense);
}