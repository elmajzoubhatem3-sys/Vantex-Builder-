import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const cardStyle = {
  background: "white",
  border: "1px solid #ddd",
  borderRadius: 12,
  padding: 20,
  color: "black",
};

export default async function StorePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const store = await prisma.store.findUnique({
    where: { id },
  });

  if (!store) {
    return <div style={{ padding: 40 }}>Store not found</div>;
  }

  return (
    <main style={{ padding: 40 }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 20,
        }}
      >
        {store.logoUrl ? (
          <img
            src={store.logoUrl}
            alt={`${store.name} logo`}
            style={{
              width: 80,
              height: 80,
              objectFit: "cover",
              borderRadius: 12,
              border: "1px solid #e5e7eb",
            }}
          />
        ) : (
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 12,
              background: "#eee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            {store.name.charAt(0)}
          </div>
        )}

        <div>
          <h1 style={{ fontSize: 28, margin: 0 }}>{store.name}</h1>
          <p style={{ color: "#6b7280", margin: 0 }}>{store.slug}</p>

          {/* Status */}
          <div style={{ marginTop: 6 }}>
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: store.isPublished ? "#dcfce7" : "#fee2e2",
                color: store.isPublished ? "#166534" : "#991b1b",
              }}
            >
              {store.isPublished ? "ON" : "OFF"}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, marginBottom: 30 }}>
        <form action={`/api/stores/${id}/toggle`} method="POST">
          <button
            type="submit"
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              background: store.isPublished ? "#ef4444" : "#22c55e",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {store.isPublished ? "Turn OFF" : "Turn ON"}
          </button>
        </form>

        <form action={`/api/stores/${id}/delete`} method="POST">
          <button
            type="submit"
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              background: "#ef4444",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Delete Store
          </button>
        </form>
      </div>

      <h2 style={{ marginBottom: 20 }}>Store Dashboard</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 220px)",
          gap: 20,
        }}
      >
        <a href={`/stores/${id}/products/new`} style={{ textDecoration: "none" }}>
          <div style={cardStyle}>
            <h3>Add Product</h3>
            <p>Add a new product to this store</p>
          </div>
        </a>

        <a href={`/stores/${id}/products`} style={{ textDecoration: "none" }}>
          <div style={cardStyle}>
            <h3>View Products</h3>
            <p>See all products for this store</p>
          </div>
        </a>

        <a href={`/stores/${id}/orders`} style={{ textDecoration: "none" }}>
          <div style={cardStyle}>
            <h3>Orders</h3>
            <p>Manage orders</p>
          </div>
        </a>

        <a href={`/stores/${id}/design`} style={{ textDecoration: "none" }}>
          <div style={cardStyle}>
            <h3>Design</h3>
            <p>Edit store design</p>
          </div>
        </a>
      </div>
    </main>
  );
}