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
    where: {
      userId,
    },
    include: {
      category: true,
    },
  });

  const categoryMap: Record<string, number> = {};

  for (const expense of expenses) {
    const categoryName = expense.category?.name || "Other";

    categoryMap[categoryName] =
      (categoryMap[categoryName] || 0) + expense.amount;
  }

  const categoryData = Object.entries(categoryMap).map(
    ([category, amount]) => ({
      category,
      amount,
    })
  );

  const totalSpent = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const budget = await prisma.budget.findFirst({
    where: {
      userId,
    },
  });

  const totalBudget =
    (budget?.totalAmount ?? 0) + (budget?.topUps ?? 0);

  return Response.json({
    categoryData,
    budgetData: [
      {
        name: "Budget",
        value: totalBudget,
      },
      {
        name: "Spent",
        value: totalSpent,
      },
    ],
  });
}