"use client";

import { useMemo, useState } from "react";

function hexToRgb(hex: string) {
  const safeHex = hex.replace("#", "");
  const normalized =
    safeHex.length === 3
      ? safeHex
          .split("")
          .map((c) => c + c)
          .join("")
      : safeHex;

  const bigint = parseInt(normalized, 16);

  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function getContrastTextColor(background: string) {
  try {
    const { r, g, b } = hexToRgb(background);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 155 ? "#111827" : "#ffffff";
  } catch {
    return "#ffffff";
  }
}

export default function ShopAnimated({ store, products }: any) {
  const theme = store.themeConfig || {};

  const bodyColor = theme.bodyColor || "#f8fafc";
  const textColor = theme.textColor || "#111827";
  const cartColor = theme.cartColor || "#fb923c";
  const contactColor = theme.contactColor || "#22c55e";

  const cartTextColor = getContrastTextColor(cartColor);

  const logoSection =
    store.pageSections?.find((section: any) => section.type === "logo") || null;

  const bannerSections =
    store.pageSections?.filter(
      (section: any) => section.type === "banner" && section.enabled && section.image
    ) || [];

  const logoPosition = logoSection?.position || store.logoPosition || "left";
  const namePosition =
    logoSection?.namePosition || store.namePosition || "right";

  const justifyContentMap: Record<string, string> = {
    left: "flex-start",
    center: "center",
    right: "flex-end",
  };

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentBanner, setCurrentBanner] = useState(0);

  const categories = useMemo(() => {
    const categorySet = new Set<string>();

    products.forEach((product: any) => {
      if (product.category && String(product.category).trim()) {
        categorySet.add(product.category);
      }
    });

    return ["All", ...Array.from(categorySet)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((product: any) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const renderLogo = () => {
    if (store.logoUrl) {
      return (
        <img
          src={store.logoUrl}
          alt={store.name}
          style={{
            width: 88,
            height: 88,
            borderRadius: 22,
            objectFit: "cover",
            background: "white",
            border: "1px solid #e5e7eb",
            boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
          }}
        />
      );
    }

    return (
      <div
        style={{
          width: 88,
          height: 88,
          borderRadius: 22,
          background: "#e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 30,
          fontWeight: 800,
          color: "#111827",
          boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
        }}
      >
        {store.name?.charAt(0)?.toUpperCase()}
      </div>
    );
  };

  const renderStoreName = () => (
    <div>
      <h1
        style={{
          margin: 0,
          fontSize: 34,
          lineHeight: 1.1,
          fontWeight: 800,
          color: textColor,
        }}
      >
        {store.name}
      </h1>

      <div
        style={{
          marginTop: 8,
          color: "#6b7280",
          fontSize: 15,
        }}
      >
        Crafted to perfection
      </div>
    </div>
  );

  const renderLogoAndName = () => {
    if (namePosition === "bottom") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems:
              logoPosition === "left"
                ? "flex-start"
                : logoPosition === "right"
                ? "flex-end"
                : "center",
            gap: 14,
          }}
        >
          {renderLogo()}
          {renderStoreName()}
        </div>
      );
    }

    if (namePosition === "left") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
          }}
        >
          {renderStoreName()}
          {renderLogo()}
        </div>
      );
    }

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
        }}
      >
        {renderLogo()}
        {renderStoreName()}
      </div>
    );
  };

  const nextBanner = () => {
    if (bannerSections.length <= 1) return;
    setCurrentBanner((prev) => (prev + 1) % bannerSections.length);
  };

  const prevBanner = () => {
    if (bannerSections.length <= 1) return;
    setCurrentBanner((prev) =>
      prev === 0 ? bannerSections.length - 1 : prev - 1
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bodyColor,
        color: textColor,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "24px 18px 40px",
        }}
      >
        {/* Top info */}
        <div
          style={{
            display: "flex",
            justifyContent: justifyContentMap[logoPosition] || "flex-start",
            marginBottom: 18,
          }}
        >
          {renderLogoAndName()}
        </div>

        {/* Cart separate */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 22,
          }}
        >
          <button
            style={{
              background: cartColor,
              color: cartTextColor,
              border: "none",
              borderRadius: 14,
              padding: "12px 18px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            }}
          >
            View Cart
          </button>
        </div>

        {/* Categories */}
        {categories.length > 1 && (
          <div
            style={{
              display: "flex",
              gap: 14,
              overflowX: "auto",
              paddingBottom: 10,
              marginBottom: 24,
            }}
          >
            {categories.map((category) => {
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    minWidth: 92,
                    padding: "12px 14px",
                    borderRadius: 18,
                    border: active ? `2px solid ${cartColor}` : "1px solid #e5e7eb",
                    background: active ? "#fff7ed" : "white",
                    color: textColor,
                    cursor: "pointer",
                    fontWeight: 700,
                    flexShrink: 0,
                    boxShadow: active ? "0 6px 16px rgba(0,0,0,0.06)" : "none",
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Banner slider */}
        {bannerSections.length > 0 && (
          <div
            style={{
              position: "relative",
              borderRadius: 24,
              overflow: "hidden",
              marginBottom: 26,
              background: "#e5e7eb",
              boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={bannerSections[currentBanner].image}
              alt="Store banner"
              style={{
                width: "100%",
                height: 320,
                objectFit: "cover",
                display: "block",
              }}
            />

            {bannerSections.length > 1 && (
              <>
                <button
                  onClick={prevBanner}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: 12,
                    transform: "translateY(-50%)",
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(255,255,255,0.9)",
                    cursor: "pointer",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  ‹
                </button>

                <button
                  onClick={nextBanner}
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: 12,
                    transform: "translateY(-50%)",
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(255,255,255,0.9)",
                    cursor: "pointer",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  ›
                </button>
              </>
            )}
          </div>
        )}

        {/* Products */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: 22,
              padding: 32,
              textAlign: "center",
              color: "#6b7280",
              boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
            }}
          >
            No products yet
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {filteredProducts.map((product: any) => (
              <div
                key={product.id}
                style={{
                  background: "white",
                  borderRadius: 22,
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 12px 28px rgba(0,0,0,0.05)",
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: "0 0 10px 0",
                      fontSize: 21,
                      fontWeight: 800,
                      color: textColor,
                    }}
                  >
                    {product.name}
                  </h3>

                  {product.description && (
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: 14,
                        lineHeight: 1.6,
                        marginBottom: 10,
                      }}
                    >
                      {product.description}
                    </div>
                  )}

                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: textColor,
                      marginBottom: 12,
                    }}
                  >
                    ${product.price}
                  </div>

                  <button
                    style={{
                      padding: "10px 16px",
                      background: cartColor,
                      color: cartTextColor,
                      border: "none",
                      borderRadius: 12,
                      cursor: "pointer",
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

                <div
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "#f3f4f6",
                    flexShrink: 0,
                    border: "1px solid #e5e7eb",
                  }}
                >
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#9ca3af",
                        fontWeight: 600,
                        fontSize: 12,
                      }}
                    >
                      No image
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact */}
        <div
          style={{
            marginTop: 30,
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: 22,
            padding: 24,
            boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: 10,
              fontSize: 24,
              fontWeight: 800,
              color: textColor,
            }}
          >
            Contact
          </h3>

          <div
            style={{
              color: contactColor,
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {store.phone
              ? `WhatsApp: ${store.phone}`
              : "Contact details will be added soon"}
          </div>
        </div>
      </div>
    </div>
  );
}