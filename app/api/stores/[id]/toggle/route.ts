import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const store = await prisma.store.findUnique({
    where: { id },
  });

  if (!store) {
    return new Response("Store not found", { status: 404 });
  }

  await prisma.store.update({
    where: { id },
    data: {
      isPublished: !store.isPublished,
    },
  });

  return Response.redirect(new URL(`/stores/${id}`, req.url));
}