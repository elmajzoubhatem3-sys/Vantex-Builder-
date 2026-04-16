import { PrismaClient } from "@prisma/client";
import ShopAnimated from "@/app/components/shop-animated";

const prisma = new PrismaClient();

export default async function ShopPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const store = await prisma.store.findUnique({
    where: { id },
  });

  const products = await prisma.product.findMany({
    where: { storeId: id },
  });

  return <ShopAnimated store={store} products={products} />;
}