"use client";

import { motion } from "framer-motion";

export default function HomeAnimated({ stores }: any) {
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        {stores.length} stores found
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{
              background: "white",
              padding: 20,
              borderRadius: 12,
            }}
          >
            <h3>{store.name}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}