import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { prisma } from "@/lib/prisma";

type ViewerPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ViewerPageProps) {
  const { slug } = await params;
  const document = await prisma.markdownDocument.findUnique({
    where: { slug },
    select: { title: true },
  });

  return {
    title: document ? `${document.title} | MD Viewer` : "Markdown not found",
  };
}

export default async function ViewerPage({ params }: ViewerPageProps) {
  const { slug } = await params;
  const document = await prisma.markdownDocument.findUnique({
    where: { slug },
    select: {
      title: true,
      content: true,
      updatedAt: true,
    },
  });

  if (!document) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <article className="mx-auto min-h-screen max-w-4xl px-6 py-8 sm:px-10 lg:px-14">
        <header className="mb-8 border-b border-neutral-200 pb-5">
          <Link
            href="/"
            className="text-sm font-semibold text-neutral-950"
          >
            MD Viewer
          </Link>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">
            {document.title}
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Updated {document.updatedAt.toLocaleDateString()}
          </p>
        </header>
        <div className="markdown-body">
          <MarkdownRenderer content={document.content} />
        </div>
      </article>
    </main>
  );
}
