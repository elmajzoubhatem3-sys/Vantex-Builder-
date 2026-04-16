"use client";

import { useMemo, useState } from "react";

export default function AddProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const previewUrl = useMemo(() => {
    if (!selectedFile) return "";
    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setSelectedFile(file);
  };

  const handleCreate = async () => {
    const { id } = await params;

    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price: parseFloat(price),
        imageUrl: previewUrl,
        storeId: id,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed");
      return;
    }

    alert("Product created!");
    setName("");
    setPrice("");
    setSelectedFile(null);
  };

  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 30, marginBottom: 25 }}>Add Product</h1>

      <div
        style={{
          maxWidth: 700,
          background: "white",
          padding: 30,
          borderRadius: 16,
          border: "1px solid #e5e7eb",
        }}
      >
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            display: "block",
            marginBottom: 16,
            width: "100%",
            height: 52,
            padding: "0 16px",
            borderRadius: 10,
            border: "1px solid #d1d5db",
            fontSize: 16,
          }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            display: "block",
            marginBottom: 20,
            width: "100%",
            height: 52,
            padding: "0 16px",
            borderRadius: 10,
            border: "1px solid #d1d5db",
            fontSize: 16,
          }}
        />

        <label
          htmlFor="imageUpload"
          style={{
            display: "block",
            width: "100%",
            minHeight: 220,
            border: "2px dashed #cbd5e1",
            borderRadius: 16,
            background: "#f8fafc",
            cursor: "pointer",
            padding: 20,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {!previewUrl ? (
            <div style={{ paddingTop: 55 }}>
              <p style={{ fontSize: 18, marginBottom: 8 }}>
                Drag & Drop image here
              </p>
              <p style={{ color: "#6b7280" }}>or click to upload</p>
            </div>
          ) : (
            <img
              src={previewUrl}
              alt="Preview"
              style={{
                width: "100%",
                maxHeight: 300,
                objectFit: "cover",
                borderRadius: 12,
              }}
            />
          )}
        </label>

        <input
          id="imageUpload"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
        />

        <button
          onClick={handleCreate}
          style={{
            height: 50,
            padding: "0 22px",
            borderRadius: 10,
            border: "none",
            background: "orange",
            color: "white",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </div>
    </main>
  );
}