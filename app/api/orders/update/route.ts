import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const order = await prisma.order.update({
      where: { id: body.orderId },
      data: {
        status: body.status,
      },
    });

    return Response.json(order);
  } catch (error) {
    return Response.json({ error: "Error updating order" }, { status: 500 });
  }
}