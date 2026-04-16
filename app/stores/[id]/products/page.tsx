import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const products = await prisma.product.findMany({
    where: { storeId: id },
  });

  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Products</h1>

      {products.length === 0 && <p>No products yet</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 15,
              background: "white",
            }}
          >
            {product.imageUrl && (
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  overflow: "hidden",
                  borderRadius: 8,
                  marginBottom: 12,
                  background: "#f3f4f6",
                }}
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            )}

            <h2 style={{ fontSize: 20, marginBottom: 6 }}>{product.name}</h2>
            <p style={{ color: "#555" }}>${product.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}