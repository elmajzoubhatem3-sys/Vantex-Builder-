import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const dataToUpdate: any = {
      phone: body.phone,
      showBanner: body.showBanner,
      logoPosition: body.logoPosition,
      pageSections: body.pageSections,
    };

    if (body.themeConfig) {
      dataToUpdate.themeConfig = body.themeConfig;
    }

    const store = await prisma.store.update({
      where: { id: body.storeId },
      data: dataToUpdate,
    });

    return Response.json(store);
  } catch (error) {
    console.error("STORE DESIGN ERROR:", error);
    return Response.json({ error: "Error saving design" }, { status: 500 });
  }
}