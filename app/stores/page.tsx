import { PrismaClient } from "@prisma/client";
import StoresAnimated from "../components/stores-animated";

const prisma = new PrismaClient();

export default async function StoresPage() {
  const stores = await prisma.store.findMany();

  return <StoresAnimated stores={stores} />;
}