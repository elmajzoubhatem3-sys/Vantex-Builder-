import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const platform = await prisma.platformSettings.findFirst();

    const stores = await prisma.store.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        currency: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json({
      platform,
      stores,
    });
  } catch (error) {
    console.error("SETTINGS GET ERROR:", error);
    return Response.json(
      { error: "Error fetching settings" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const existing = await prisma.platformSettings.findFirst();

    let platform;

    if (existing) {
      platform = await prisma.platformSettings.update({
        where: { id: existing.id },
        data: {
          name: body.name,
          email: body.email,
          phone: body.phone,
          currency: body.currency,
          language: body.language,
          ...(body.logoUrl ? { logoUrl: body.logoUrl } : {}),
        },
      });
    } else {
      platform = await prisma.platformSettings.create({
        data: {
          name: body.name,
          email: body.email,
          phone: body.phone,
          currency: body.currency,
          language: body.language,
          logoUrl: body.logoUrl,
        },
      });
    }

    if (Array.isArray(body.stores)) {
      for (const store of body.stores) {
        await prisma.store.update({
          where: { id: store.id },
          data: {
            currency: store.currency || null,
          },
        });
      }
    }

    return Response.json(platform);
  } catch (error) {
    console.error("SETTINGS ERROR:", error);
    return Response.json({ error: "Error saving settings" }, { status: 500 });
  }
}