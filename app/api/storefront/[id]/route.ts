import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const store = await prisma.store.findUnique({
    where: { id },
  });

  const products = await prisma.product.findMany({
    where: { storeId: id },
  });

  return Response.json({ store, products });
}