import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const product = await prisma.product.create({
      data: {
        name: body.name,
        price: body.price,
        imageUrl: body.imageUrl,
        storeId: body.storeId,
      },
    });

    return Response.json(product);
  } catch (error) {
    console.error("API ERROR:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}