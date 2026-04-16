"use client";

import { useEffect, useState } from "react";

type SectionType = {
  id: string;
  type: string;
  enabled: boolean;
  order: number;
  title?: string;
  text?: string;
  image?: string | null;
  position?: string;
  namePosition?: string;
};

export default function DesignPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [phone, setPhone] = useState("");
  const [showBanner, setShowBanner] = useState(true);
  const [sections, setSections] = useState<SectionType[]>([]);
  const [theme, setTheme] = useState({
    headerColor: "#111827",
    bodyColor: "#f3f4f6",
    textColor: "#111827",
    cartColor: "#fb923c",
    contactColor: "#22c55e",
  });

  useEffect(() => {
    const loadStore = async () => {
      const { id } = await params;
      const res = await fetch(`/api/storefront/${id}`);
      const data = await res.json();

      const loadedSections: SectionType[] = [...(data.store?.pageSections || [])];

      const hasLogo = loadedSections.some((s) => s.type === "logo");
      const hasProducts = loadedSections.some((s) => s.type === "products");
      const hasContact = loadedSections.some((s) => s.type === "contact");

      if (!hasLogo) {
        loadedSections.unshift({
          id: `logo-${Date.now()}`,
          type: "logo",
          enabled: true,
          order: 1,
          position: data.store?.logoPosition || "left",
          namePosition: data.store?.namePosition || "right",
        });
      }

      if (!hasProducts) {
        loadedSections.push({
          id: `products-${Date.now()}`,
          type: "products",
          enabled: true,
          order: loadedSections.length + 1,
          title: "Featured Products",
        });
      }

      if (!hasContact) {
        loadedSections.push({
          id: `contact-${Date.now()}`,
          type: "contact",
          enabled: true,
          order: loadedSections.length + 1,
          title: "Contact Us",
        });
      }

      const reordered = loadedSections.map((section, i) => ({
        ...section,
        order: i + 1,
      }));

      setPhone(data.store?.phone || "");
      setShowBanner(data.store?.showBanner ?? true);
      setSections(reordered);

      setTheme({
        headerColor: data.store?.themeConfig?.headerColor || "#111827",
        bodyColor: data.store?.themeConfig?.bodyColor || "#f3f4f6",
        textColor: data.store?.themeConfig?.textColor || "#111827",
        cartColor: data.store?.themeConfig?.cartColor || "#fb923c",
        contactColor: data.store?.themeConfig?.contactColor || "#22c55e",
      });
    };

    loadStore();
  }, [params]);

  const normalizeOrders = (updated: SectionType[]) =>
    updated.map((section, i) => ({
      ...section,
      order: i + 1,
    }));

  const moveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...sections];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    setSections(normalizeOrders(updated));
  };

  const moveDown = (index: number) => {
    if (index === sections.length - 1) return;
    const updated = [...sections];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    setSections(normalizeOrders(updated));
  };

  const toggleSection = (index: number) => {
    const updated = [...sections];
    updated[index].enabled = !updated[index].enabled;
    setSections(updated);
  };

  const removeSection = (index: number) => {
    const target = sections[index];

    if (
      target.type === "logo" ||
      target.type === "products" ||
      target.type === "contact"
    ) {
      alert("This section cannot be removed");
      return;
    }

    const updated = sections.filter((_, i) => i !== index);
    setSections(normalizeOrders(updated));
  };

  const addBannerSection = () => {
    const updated = [
      ...sections,
      {
        id: `banner-${Date.now()}`,
        type: "banner",
        enabled: true,
        order: sections.length + 1,
        image: null,
      },
    ];
    setSections(normalizeOrders(updated));
  };

  const updateLogoPosition = (value: string) => {
    const updated = sections.map((section) =>
      section.type === "logo" ? { ...section, position: value } : section
    );
    setSections(updated);
  };

  const updateNamePosition = (value: string) => {
    const updated = sections.map((section) =>
      section.type === "logo" ? { ...section, namePosition: value } : section
    );
    setSections(updated);
  };

  const uploadBannerImage = async (index: number, file: File | null) => {
    if (!file) return;

    const base64 = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });

    const updated = [...sections];
    updated[index] = {
      ...updated[index],
      image: base64,
    };
    setSections(updated);
  };

  const handleSave = async () => {
    const { id } = await params;

    const logoSection = sections.find((s) => s.type === "logo");
    const logoPosition = logoSection?.position || "left";
    const namePosition = logoSection?.namePosition || "right";

    const res = await fetch("/api/store-design", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        storeId: id,
        phone,
        showBanner,
        logoPosition,
        namePosition,
        pageSections: sections,
        themeConfig: theme,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed");
      return;
    }

    alert("Design saved!");
  };

  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ marginBottom: 20 }}>Store Design</h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <button
          onClick={addBannerSection}
          style={{
            padding: "10px 16px",
            background: "#111827",
            color: "white",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
          }}
        >
          + Add Banner Section
        </button>
      </div>

      <input
        placeholder="WhatsApp Number (961XXXXXXXX)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          display: "block",
          marginBottom: 20,
          width: 300,
          height: 40,
          padding: "0 12px",
        }}
      />

      <div style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 12 }}>Colors</h3>

        <div style={{ marginBottom: 10 }}>
          <input
            type="color"
            value={theme.headerColor}
            onChange={(e) =>
              setTheme({ ...theme, headerColor: e.target.value })
            }
          />{" "}
          <label>Header</label>
        </div>

        <div style={{ marginBottom: 10 }}>
          <input
            type="color"
            value={theme.bodyColor}
            onChange={(e) =>
              setTheme({ ...theme, bodyColor: e.target.value })
            }
          />{" "}
          <label>Body</label>
        </div>

        <div style={{ marginBottom: 10 }}>
          <input
            type="color"
            value={theme.textColor}
            onChange={(e) =>
              setTheme({ ...theme, textColor: e.target.value })
            }
          />{" "}
          <label>Text</label>
        </div>

        <div style={{ marginBottom: 10 }}>
          <input
            type="color"
            value={theme.cartColor}
            onChange={(e) =>
              setTheme({ ...theme, cartColor: e.target.value })
            }
          />{" "}
          <label>Cart</label>
        </div>

        <div style={{ marginBottom: 10 }}>
          <input
            type="color"
            value={theme.contactColor}
            onChange={(e) =>
              setTheme({ ...theme, contactColor: e.target.value })
            }
          />{" "}
          <label>Contact</label>
        </div>
      </div>

      <label style={{ display: "block", marginBottom: 10 }}>
        <input
          type="checkbox"
          checked={showBanner}
          onChange={(e) => setShowBanner(e.target.checked)}
        />{" "}
        Show Banner Sections
      </label>

      <div
        style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          maxWidth: 900,
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: 16 }}>Page Sections</h2>

        {sections.map((section, index) => (
          <div
            key={section.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              marginBottom: 12,
              background: "#fafafa",
              padding: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 16,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{section.type}</div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>
                  order: {section.order} •{" "}
                  {section.enabled ? "enabled" : "hidden"}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <button onClick={() => moveUp(index)}>↑</button>
                <button onClick={() => moveDown(index)}>↓</button>
                <button onClick={() => toggleSection(index)}>
                  {section.enabled ? "Hide" : "Show"}
                </button>
                <button onClick={() => removeSection(index)}>Remove</button>
              </div>
            </div>

            {section.type === "logo" && (
              <div style={{ marginTop: 14 }}>
                <label style={{ display: "block", marginBottom: 8 }}>
                  Logo Position
                </label>
                <select
                  value={section.position || "left"}
                  onChange={(e) => updateLogoPosition(e.target.value)}
                  style={{
                    height: 40,
                    padding: "0 10px",
                    width: 260,
                    marginBottom: 12,
                  }}
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>

                <label style={{ display: "block", marginBottom: 8 }}>
                  Store Name Position
                </label>
                <select
                  value={section.namePosition || "right"}
                  onChange={(e) => updateNamePosition(e.target.value)}
                  style={{
                    height: 40,
                    padding: "0 10px",
                    width: 260,
                  }}
                >
                  <option value="right">Right of logo</option>
                  <option value="left">Left of logo</option>
                  <option value="bottom">Below logo</option>
                </select>
              </div>
            )}

            {section.type === "banner" && (
              <div style={{ marginTop: 14 }}>
                <label
                  style={{
                    display: "block",
                    width: "100%",
                    maxWidth: 700,
                    height: 200,
                    border: "2px dashed #ccc",
                    borderRadius: 14,
                    cursor: "pointer",
                    overflow: "hidden",
                    background: "#f9fafb",
                  }}
                >
                  {section.image ? (
                    <img
                      src={section.image}
                      alt="Banner section"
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
                        color: "#6b7280",
                      }}
                    >
                      Drop or click banner image
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) =>
                      uploadBannerImage(index, e.target.files?.[0] || null)
                    }
                  />
                </label>
              </div>
            )}

            {section.type === "products" && (
              <div style={{ marginTop: 14 }}>
                <input
                  value={section.title || ""}
                  onChange={(e) => {
                    const updated = [...sections];
                    updated[index].title = e.target.value;
                    setSections(updated);
                  }}
                  placeholder="Products section title"
                  style={{
                    width: "100%",
                    maxWidth: 320,
                    height: 40,
                    padding: "0 12px",
                  }}
                />
              </div>
            )}

            {section.type === "contact" && (
              <div style={{ marginTop: 14 }}>
                <input
                  value={section.title || ""}
                  onChange={(e) => {
                    const updated = [...sections];
                    updated[index].title = e.target.value;
                    setSections(updated);
                  }}
                  placeholder="Contact section title"
                  style={{
                    width: "100%",
                    maxWidth: 320,
                    height: 40,
                    padding: "0 12px",
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        style={{
          marginTop: 10,
          padding: "10px 20px",
          background: "orange",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Save
      </button>
    </main>
  );
}