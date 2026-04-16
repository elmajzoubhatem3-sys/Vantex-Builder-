import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const defaultThemeConfig = {
      font: "Arial",
      buttonStyle: "rounded",
      cardStyle: "shadow",
      headerStyle: "default",
      footerStyle: "default",
      containerWidth: "wide",
      headerColor: "#111827",
      bodyColor: "#f3f4f6",
      textColor: "#111827",
      cartColor: "#fb923c",
      contactColor: "#22c55e",
    };

    const defaultPageSections = [
      {
        id: "logo-1",
        type: "logo",
        enabled: true,
        order: 1,
        position: body.logoPosition || "left",
      },
      {
        id: "banner-1",
        type: "banner",
        enabled: body.showBanner ?? true,
        order: 2,
        image: body.bannerImage || null,
      },
      {
        id: "products-1",
        type: "products",
        enabled: true,
        order: 3,
        title: "Featured Products",
      },
      {
        id: "contact-1",
        type: "contact",
        enabled: true,
        order: 4,
        title: "Contact Us",
      },
    ];

    const store = await prisma.store.create({
      data: {
        name: body.name,
        slug: body.slug,
        businessType: body.businessType || "general",
        template: body.template || "basic",
        isPublished: body.isPublished ?? false,
        logoUrl: body.logoUrl || null,
        logoPosition: body.logoPosition || "left",
        phone: body.phone || null,
        showBanner: body.showBanner ?? true,
        bannerPosition: body.bannerPosition || "top",
        bannerImage: body.bannerImage || null,
        primaryColor: body.primaryColor || "#111827",
        secondaryColor: body.secondaryColor || "#fb923c",
        themeConfig: body.themeConfig || defaultThemeConfig,
        pageSections: defaultPageSections,
      },
    });

    return Response.json(store);
  } catch (error) {
    console.error("API ERROR:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}