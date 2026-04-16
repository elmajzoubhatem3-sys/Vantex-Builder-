"use client";

import { useState } from "react";

export default function CreateStorePage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");

  const [headerColor, setHeaderColor] = useState("#111827");
  const [bodyColor, setBodyColor] = useState("#f3f4f6");
  const [textColor, setTextColor] = useState("#111827");
  const [cartColor, setCartColor] = useState("#fb923c");
  const [contactColor, setContactColor] = useState("#22c55e");

  const [logoFile, setLogoFile] = useState<File | null>(null);

  const handleCreate = async () => {
    if (!name || !slug) {
      alert("Fill all fields");
      return;
    }

    let logoBase64: string | null = null;

    if (logoFile) {
      logoBase64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(logoFile);
      });
    }

    const res = await fetch("/api/stores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        slug,
        logoUrl: logoBase64,
        themeConfig: {
          headerColor,
          bodyColor,
          textColor,
          cartColor,
          contactColor,
        },
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Error creating store");
      return;
    }

    window.location.href = `/stores/${data.id}`;
  };

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", paddingTop: 40 }}>
      <h1>Create Store</h1>

      <input
        placeholder="Store Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="store-url"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        style={inputStyle}
      />

      <h3>Colors</h3>

      <ColorInput label="Header Color" value={headerColor} setValue={setHeaderColor} />
      <ColorInput label="Body Color" value={bodyColor} setValue={setBodyColor} />
      <ColorInput label="Text Color" value={textColor} setValue={setTextColor} />
      <ColorInput label="Cart Button Color" value={cartColor} setValue={setCartColor} />
      <ColorInput label="Contact Color" value={contactColor} setValue={setContactColor} />

      <h3>Logo</h3>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
        style={{ marginBottom: 20 }}
      />

      <button onClick={handleCreate} style={btnStyle}>
        Create Store
      </button>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  height: 45,
  marginBottom: 15,
  padding: "0 12px",
  borderRadius: 10,
  border: "1px solid #ccc",
  boxSizing: "border-box" as const,
};

const btnStyle = {
  width: "100%",
  height: 50,
  background: "orange",
  color: "white",
  border: "none",
  borderRadius: 10,
  fontWeight: 700,
  cursor: "pointer",
};

function ColorInput({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
}) {
  return (
    <div style={{ marginBottom: 15 }}>
      <label>{label}</label>
      <br />
      <input
        type="color"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}