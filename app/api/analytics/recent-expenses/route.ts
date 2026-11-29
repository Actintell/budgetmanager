import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const userId = session.user.id;

  const expenses = await prisma.expense.findMany({
    where: { userId },
    include: {
      category: true,
    },
    orderBy: {
      date: "desc",
    },
    take: 10,
  });

  const incomes = await prisma.income.findMany({
    where: { userId },
    orderBy: {
      date: "desc",
    },
    take: 10,
  });

  const transactions = [
    ...expenses.map((e) => ({
      id: e.id,
      type: "expense",
      title: e.category?.name || "Other",
      note: e.note,
      amount: e.amount,
      date: e.date,
    })),

    ...incomes.map((i) => ({
      id: i.id,
      type: "income",
      title: "Income",
      note: i.note,
      amount: i.amount,
      date: i.date,
    })),
  ]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 10);

  return Response.json(transactions);
}
