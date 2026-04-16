"use client";

import { useEffect, useMemo, useState } from "react";

const inputStyle = {
  width: "100%",
  height: 42,
  marginBottom: 16,
  padding: "0 12px",
  borderRadius: 10,
  border: "1px solid #d1d5db",
  boxSizing: "border-box" as const,
};

type StoreType = {
  id: string;
  name: string;
  slug: string;
  currency?: string | null;
};

export default function SettingsPage() {
  const [platformName, setPlatformName] = useState("Vantix Builder");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [language, setLanguage] = useState("English");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [stores, setStores] = useState<StoreType[]>([]);
  const [loading, setLoading] = useState(true);

  const logoPreview = useMemo(() => {
    if (!logoFile) return "";
    return URL.createObjectURL(logoFile);
  }, [logoFile]);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();

        if (data?.platform) {
          setPlatformName(data.platform.name || "Vantix Builder");
          setEmail(data.platform.email || "");
          setPhone(data.platform.phone || "");
          setCurrency(data.platform.currency || "USD");
          setLanguage(data.platform.language || "English");
        }

        if (data?.stores) {
          setStores(data.stores);
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const updateStoreCurrency = (storeId: string, value: string) => {
    const updated = stores.map((store) =>
      store.id === storeId ? { ...store, currency: value } : store
    );
    setStores(updated);
  };

  const handleSave = async () => {
    let logoBase64: string | null = null;

    if (logoFile) {
      logoBase64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(logoFile);
      });
    }

    const res = await fetch("/api/settings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: platformName,
        email,
        phone,
        currency,
        language,
        logoUrl: logoBase64,
        stores,
      }),
    });

    if (!res.ok) {
      alert("Error saving settings");
      return;
    }

    alert("Settings saved!");
  };

  if (loading) {
    return <main style={{ padding: 20 }}>Loading...</main>;
  }

  return (
    <main style={{ maxWidth: 900 }}>
      <div
        style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: 16,
          padding: 24,
          marginBottom: 20,
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: 16 }}>
          Platform Information
        </h3>

        <label
          style={{
            display: "block",
            width: 120,
            height: 120,
            border: "2px dashed #ccc",
            borderRadius: 16,
            cursor: "pointer",
            overflow: "hidden",
            background: "#f9fafb",
            marginBottom: 20,
          }}
        >
          {logoPreview ? (
            <img
              src={logoPreview}
              alt="Platform logo preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: 14,
                color: "#6b7280",
                padding: 10,
              }}
            >
              Upload Logo
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
          />
        </label>

        <label style={{ display: "block", marginBottom: 6 }}>
          Platform Name
        </label>
        <input
          value={platformName}
          onChange={(e) => setPlatformName(e.target.value)}
          style={inputStyle}
        />

        <label style={{ display: "block", marginBottom: 6 }}>
          Support Email
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="support@email.com"
          style={inputStyle}
        />

        <label style={{ display: "block", marginBottom: 6 }}>
          Support Phone
        </label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+961..."
          style={inputStyle}
        />
      </div>

      <div
        style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: 16,
          padding: 24,
          marginBottom: 20,
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: 16 }}>
          Store Currency Management
        </h3>

        {stores.length === 0 && (
          <p style={{ color: "#6b7280", margin: 0 }}>No stores found</p>
        )}

        {stores.map((store) => (
          <div
            key={store.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 180px",
              gap: 16,
              alignItems: "center",
              padding: "12px 0",
              borderBottom: "1px solid #f1f5f9",
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{store.name}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>{store.slug}</div>
            </div>

            <select
              value={store.currency || ""}
              onChange={(e) => updateStoreCurrency(store.id, e.target.value)}
              style={{
                width: "100%",
                height: 40,
                padding: "0 10px",
                borderRadius: 10,
                border: "1px solid #d1d5db",
              }}
            >
              <option value="">Use Default</option>
              <option value="USD">USD</option>
              <option value="LBP">LBP</option>
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        style={{
          height: 45,
          padding: "0 20px",
          background: "#111827",
          color: "white",
          border: "none",
          borderRadius: 10,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Save Settings
      </button>
    </main>
  );
}