import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.orderItem.deleteMany({
    where: {
      order: {
        storeId: id,
      },
    },
  });

  await prisma.order.deleteMany({
    where: { storeId: id },
  });

  await prisma.product.deleteMany({
    where: { storeId: id },
  });

  await prisma.store.delete({
    where: { id },
  });

  return Response.redirect(new URL("/stores", req.url));
}