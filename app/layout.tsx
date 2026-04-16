"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CartProvider } from "./cart-context";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [platform, setPlatform] = useState<any>(null);
  const [search, setSearch] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        setPlatform(data);
      } catch (error) {
        console.error("Error loading platform settings:", error);
      }
    };

    loadSettings();
  }, []);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  const showSearch = pathname === "/";

  const handleSearchChange = (value: string) => {
  setSearch(value);
};

  const linkStyle = (active: boolean) => ({
    color: "white",
    textDecoration: "none",
    padding: "12px 14px",
    borderRadius: 12,
    fontWeight: 600,
    background: active ? "rgba(255,255,255,0.1)" : "transparent",
    transition: "0.2s",
    display: "block",
  });

  const getPageTitle = () => {
    if (pathname === "/") return "Dashboard";
    if (pathname === "/stores") return "Stores";
    if (pathname === "/stores/new") return "Create Store";
    if (pathname === "/settings") return "Settings";
    if (pathname.includes("/design")) return "Store Design";
    if (pathname.includes("/products")) return "Products";
    if (pathname.includes("/cart")) return "Cart";
    if (pathname.includes("/shop")) return "Storefront";
    return "Platform Panel";
  };

  const getPageSubtitle = () => {
    if (pathname === "/") return "Overview of your platform and stores";
    if (pathname === "/stores") return "Create, manage, and open your stores";
    if (pathname === "/stores/new") return "Set up a new website";
    if (pathname === "/settings") return "Manage platform settings";
    if (pathname.includes("/design")) return "Customize your store appearance";
    if (pathname.includes("/products")) return "Manage your products";
    if (pathname.includes("/cart")) return "Review customer order cart";
    if (pathname.includes("/shop")) return "Public customer-facing store page";
    return "Build, manage, and launch your stores";
  };

  return (
    <html>
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, Helvetica, sans-serif",
          background: "#f3f4f6",
        }}
      >
        <CartProvider>
          <div style={{ display: "flex", minHeight: "100vh" }}>
            <aside
              style={{
                width: 260,
                background: "#111827",
                color: "white",
                padding: 22,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 28,
                    paddingBottom: 20,
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {platform?.platform?.logoUrl ? (
                    <img
                      src={platform.platform.logoUrl}
                      alt="platform logo"
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 14,
                        objectFit: "cover",
                        background: "white",
                      }}
                    />
                  ) : (
                    <img
                      src="/logo.png"
                      alt="logo"
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 14,
                        objectFit: "cover",
                        background: "white",
                      }}
                    />
                  )}

                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800 }}>
                      {platform?.platform?.name || "Vantix Builder"}
                    </div>
                    <div style={{ fontSize: 12, color: "#9ca3af" }}>
                      Website Builder Platform
                    </div>
                  </div>
                </div>

                <nav
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <a href="/" style={linkStyle(pathname === "/")}>
                    Dashboard
                  </a>

                  <a
                    href="/stores"
                    style={linkStyle(
                      pathname === "/stores" ||
                        (pathname.startsWith("/stores/") &&
                          !pathname.includes("/shop") &&
                          !pathname.includes("/cart") &&
                          !pathname.includes("/design") &&
                          !pathname.includes("/products") &&
                          pathname !== "/stores/new")
                    )}
                  >
                    Stores
                  </a>

                  <a
                    href="/settings"
                    style={linkStyle(pathname === "/settings")}
                  >
                    Settings
                  </a>
                </nav>
              </div>

              <div
                style={{
                  paddingTop: 20,
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  color: "#9ca3af",
                  fontSize: 13,
                }}
              >
                {(platform?.platform?.name || "Vantix Builder") + " v1"}
              </div>
            </aside>

            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <header
                style={{
                  height: 78,
                  background: "white",
                  borderBottom: "1px solid #e5e7eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 28px",
                  boxSizing: "border-box",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#111827",
                    }}
                  >
                    {getPageTitle()}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#6b7280",
                      marginTop: 3,
                    }}
                  >
                    {getPageSubtitle()}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  {showSearch && (
                    <input
                      value={search}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      placeholder="Search stores..."
                      style={{
                        background: "#f3f4f6",
                        border: "1px solid #e5e7eb",
                        borderRadius: 12,
                        padding: "10px 14px",
                        color: "#111827",
                        minWidth: 260,
                        fontSize: 14,
                        outline: "none",
                      }}
                    />
                  )}
                </div>
              </header>

              <main
                style={{
                  flex: 1,
                  padding: 28,
                  boxSizing: "border-box",
                }}
              >
                {children}
              </main>
            </div>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}