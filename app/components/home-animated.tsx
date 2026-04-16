"use client";

import { motion } from "framer-motion";

const btnDark = {
  background: "#111827",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
};

const btnOrange = {
  background: "orange",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
};

export default function HomeAnimated({ stores }: any) {
  return (
    <div>
      <div style={{ color: "#6b7280", marginBottom: 20, fontSize: 14 }}>
        {stores.length} store{stores.length !== 1 ? "s" : ""} found
      </div>

      {stores.length === 0 ? (
        <div
          style={{
            background: "white",
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 24,
            color: "#6b7280",
          }}
        >
          No stores found
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {stores.map((store: any, i: number) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              style={{
                background: "white",
                padding: 20,
                borderRadius: 12,
                border: "1px solid #ddd",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {store.logoUrl ? (
                  <img
                    src={store.logoUrl}
                    alt={store.name}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 10,
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 10,
                      background: "#eee",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {store.name?.charAt(0)}
                  </div>
                )}

                <div>
                  <h3 style={{ margin: 0 }}>{store.name}</h3>
                  <p style={{ color: "#6b7280", margin: 0 }}>
                    {store.slug}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <a href={`/stores/${store.id}`}>
                  <button style={btnDark}>Manage</button>
                </a>

                <a href={`/stores/${store.id}/shop`}>
                  <button style={btnOrange}>Open</button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}