import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function DELETE(
  req: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { id } = await context.params;

  const category = await prisma.category.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!category) {
    return new Response("Category not found", { status: 404 });
  }

  await prisma.expense.deleteMany({
    where: {
      categoryId: id,
    },
  });

  await prisma.category.delete({
    where: {
      id,
    },
  });

  return Response.json({
    success: true,
  });
}
