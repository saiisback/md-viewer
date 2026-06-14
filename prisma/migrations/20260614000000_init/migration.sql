CREATE TABLE "MarkdownDocument" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "MarkdownDocument_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "MarkdownDocument_slug_key" ON "MarkdownDocument"("slug");
CREATE INDEX "MarkdownDocument_updatedAt_idx" ON "MarkdownDocument"("updatedAt");
