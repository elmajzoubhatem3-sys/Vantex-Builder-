import { PrismaClient } from "@prisma/client";
import HomeAnimated from "./components/home-animated";

const prisma = new PrismaClient();

export default async function HomePage() {
  try {
    const stores = await prisma.store.findMany({
      orderBy: { createdAt: "desc" },
    });

    return <HomeAnimated stores={stores} />;
  } catch (error) {
    console.error("Error loading stores:", error);

    return (
      <div style={{ padding: 40 }}>
        Error loading stores
      </div>
    );
  }
}