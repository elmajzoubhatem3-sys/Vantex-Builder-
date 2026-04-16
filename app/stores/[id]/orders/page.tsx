import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const orders = await prisma.order.findMany({
    where: { storeId: id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Orders</h1>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            padding: 20,
            marginBottom: 15,
            borderRadius: 12,
            background: "white",
          }}
        >
          <h3 style={{ marginBottom: 4 }}>{order.customerName}</h3>
          <p style={{ color: "#6b7280", marginBottom: 10 }}>
            {order.customerPhone}
          </p>

          {/* Items */}
          <div style={{ marginBottom: 10 }}>
            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} x{item.qty}
              </p>
            ))}
          </div>

          <strong>Total: ${order.total}</strong>

          {/* Status */}
          <div style={{ marginTop: 12 }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                background:
                  order.status === "done"
                    ? "#dcfce7"
                    : order.status === "preparing"
                    ? "#fef3c7"
                    : "#e5e7eb",
                color:
                  order.status === "done"
                    ? "#166534"
                    : order.status === "preparing"
                    ? "#92400e"
                    : "#374151",
              }}
            >
              {order.status}
            </span>
          </div>

          {/* Buttons */}
          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <button
              onClick={async () => {
                await fetch("/api/orders/update", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    orderId: order.id,
                    status: "preparing",
                  }),
                });
                location.reload();
              }}
              style={{
                padding: "6px 12px",
                borderRadius: 8,
                border: "none",
                background: "#facc15",
                cursor: "pointer",
              }}
            >
              Preparing
            </button>

            <button
              onClick={async () => {
                await fetch("/api/orders/update", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    orderId: order.id,
                    status: "done",
                  }),
                });
                location.reload();
              }}
              style={{
                padding: "6px 12px",
                borderRadius: 8,
                border: "none",
                background: "#22c55e",
                color: "white",
                cursor: "pointer",
              }}
            >
              Done
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}