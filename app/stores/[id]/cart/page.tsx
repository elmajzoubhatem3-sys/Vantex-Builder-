"use client";

import { useCart } from "@/app/cart-context";
import { useState } from "react";

export default function CartPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { items, increase, decrease, remove } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleOrder = async () => {
    const { id } = await params;

    if (!name || !phone) {
      alert("Fill all fields");
      return;
    }

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        storeId: id,
        customerName: name,
        customerPhone: phone,
        items,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed");
      return;
    }

    alert("Order placed successfully!");
    window.location.href = `/stores/${id}/shop`;
  };

  return (
    <main style={{ padding: 40, background: "#f3f4f6", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Your Cart</h1>

      {items.length === 0 && <p>No items in cart</p>}

      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        <div style={{ flex: 2 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: 15,
                background: "white",
                padding: 15,
                borderRadius: 12,
                marginBottom: 15,
                alignItems: "center",
                border: "1px solid #ddd",
              }}
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 10,
                    objectFit: "cover",
                  }}
                />
              )}

              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ margin: "4px 0", color: "#555" }}>${item.price}</p>

                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => decrease(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increase(item.id)}>+</button>
                  <button onClick={() => remove(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            flex: 1,
            background: "white",
            padding: 20,
            borderRadius: 12,
            border: "1px solid #ddd",
            height: "fit-content",
          }}
        >
          <h2>Total: ${total}</h2>

          <input
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              marginBottom: 10,
              height: 40,
              padding: "0 10px",
            }}
          />

          <input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{
              width: "100%",
              marginBottom: 10,
              height: 40,
              padding: "0 10px",
            }}
          />

          <button
            onClick={handleOrder}
            style={{
              width: "100%",
              height: 45,
              background: "green",
              color: "white",
              border: "none",
              borderRadius: 8,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </main>
  );
}