-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Store" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "businessType" TEXT NOT NULL DEFAULT 'general',
    "template" TEXT NOT NULL DEFAULT 'basic',
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "logoUrl" TEXT,
    "phone" TEXT,
    "primaryColor" TEXT DEFAULT '#111827',
    "secondaryColor" TEXT DEFAULT '#fb923c',
    "bannerTitle" TEXT,
    "bannerText" TEXT,
    "showBanner" BOOLEAN NOT NULL DEFAULT true,
    "logoPosition" TEXT NOT NULL DEFAULT 'left',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Store" ("bannerText", "bannerTitle", "createdAt", "id", "logoPosition", "logoUrl", "name", "phone", "primaryColor", "secondaryColor", "showBanner", "slug") SELECT "bannerText", "bannerTitle", "createdAt", "id", "logoPosition", "logoUrl", "name", "phone", "primaryColor", "secondaryColor", "showBanner", "slug" FROM "Store";
DROP TABLE "Store";
ALTER TABLE "new_Store" RENAME TO "Store";
CREATE UNIQUE INDEX "Store_slug_key" ON "Store"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
