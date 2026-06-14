"use server";

import { prisma } from "@/lib/prisma";
import { randomSuffix, slugify } from "@/lib/slug";

export type SaveMarkdownState = {
  error?: string;
  slug?: string;
};

export async function saveMarkdown(
  _previousState: SaveMarkdownState,
  formData: FormData,
): Promise<SaveMarkdownState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const requestedSlug = String(formData.get("slug") ?? "").trim();

  if (!content) {
    return { error: "Paste some Markdown before sharing." };
  }

  const firstHeading = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const documentTitle = title || firstHeading || "Untitled Markdown";
  const baseSlug = slugify(requestedSlug || documentTitle || content.slice(0, 48));

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const slug = attempt === 0 ? baseSlug : `${baseSlug}-${randomSuffix()}`;

    try {
      const document = await prisma.markdownDocument.create({
        data: {
          slug,
          title: documentTitle,
          content,
        },
        select: { slug: true },
      });

      return { slug: document.slug };
    } catch (error) {
      const maybePrismaError = error as { code?: string };
      if (maybePrismaError.code !== "P2002") {
        throw error;
      }
    }
  }

  return { error: "Could not create a unique link. Try a different slug." };
}
