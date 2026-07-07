import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const userId = session.user.id;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const startOfMonth = new Date(year, month, 1);
  const endOfMonth = new Date(year, month + 1, 0);

  // 💰 Бюджет
  const budget = await prisma.budget.findFirst({
    where: { userId },
  });

  // 💸 Расходы
  const expenses = await prisma.expense.findMany({
    where: {
      userId,
      date: {
        gte: startOfMonth,
        lte: endOfMonth,
      },
    },
  });
  // 💵 ДОХОДЫ
  const incomes = await prisma.income.findMany({
    where: { userId },
  });

  const incomeTotal = incomes.reduce(
    (sum, i) => sum + i.amount,
    0
  );
  const spent = expenses.reduce((sum, e) => sum + e.amount, 0);

  // 🧾 Обязательные расходы
  const fixed = await prisma.fixedExpense.findMany({
    where: { userId },
  });

  const fixedTotal = fixed.reduce((sum, f) => sum + f.amount, 0);

  // 🏦 Накопления
  const savings = await prisma.savingsGoal.findMany({
    where: { userId },
  });

  const savedTotal = savings.reduce((sum, s) => sum + s.savedAmount, 0);

  // 💰 Общий бюджет
  const totalBudget =
    (budget?.totalAmount || 0) +
    (budget?.topUps || 0) +
    incomeTotal;

  // 📆 Дней осталось
  const daysLeft = Math.max(0, endOfMonth.getDate() - now.getDate());

  // 💵 Доступно
  const available =
    totalBudget - spent - fixedTotal - savedTotal;

  // 📊 Дневной лимит
  const dailyLimit =
    daysLeft > 0 ? available / daysLeft : 0;

  return Response.json({
    totalBudget,
    incomeTotal,
    spent,
    fixedTotal,
    savedTotal,
    available,
    daysLeft,
    dailyLimit,
  });
}