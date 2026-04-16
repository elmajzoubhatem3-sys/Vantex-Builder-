"use client";

import { motion } from "framer-motion";

const btnDark = {
  background: "#111827",
  color: "white",
  border: "none",
  padding: "9px 14px",
  borderRadius: 10,
  cursor: "pointer",
};

const btnOrange = {
  background: "orange",
  color: "white",
  border: "none",
  padding: "9px 14px",
  borderRadius: 10,
  cursor: "pointer",
};

const btnLight = {
  background: "#f3f4f6",
  color: "#111827",
  border: "1px solid #e5e7eb",
  padding: "9px 14px",
  borderRadius: 10,
  cursor: "pointer",
};

export default function StoresAnimated({ stores }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginBottom: 30,
        }}
      >
        <motion.a
          href="/stores/new"
          whileHover={{ scale: 1.03 }}
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              background: "white",
              border: "2px dashed #d1d5db",
              borderRadius: 18,
              padding: 28,
              minHeight: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              color: "#111827",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "#fff7ed",
                color: "orange",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                fontWeight: 700,
                marginBottom: 14,
              }}
            >
              +
            </div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>
              Create New Store
            </div>
            <div style={{ color: "#6b7280", marginTop: 6, fontSize: 14 }}>
              Start building a new website
            </div>
          </div>
        </motion.a>
      </div>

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
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ scale: 1.02 }}
            style={{
              background: "white",
              borderRadius: 18,
              padding: 22,
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              {store.logoUrl ? (
                <img
                  src={store.logoUrl}
                  alt={store.name}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 12,
                    objectFit: "cover",
                    border: "1px solid #e5e7eb",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 12,
                    background: "#f3f4f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  {store.name?.charAt(0)?.toUpperCase()}
                </div>
              )}

              <div>
                <h3 style={{ margin: 0, fontSize: 22 }}>{store.name}</h3>
                <p style={{ color: "#6b7280", marginTop: 6 }}>{store.slug}</p>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={`/stores/${store.id}`}>
                <button style={btnDark}>Manage</button>
              </a>

              <a href={`/stores/${store.id}/shop`}>
                <button style={btnOrange}>Open Store</button>
              </a>

              <a href={`/stores/${store.id}/design`}>
                <button style={btnLight}>Design</button>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}