import { Editor } from "@/components/Editor";

const sampleMarkdown = `# Project Notes

Paste Markdown on the left. Preview it on the right.

## Supports

- GitHub-flavored Markdown
- Tables
- Task lists
- Code blocks

\`\`\`ts
const shared = "fast";
\`\`\`
`;

export default function Home() {
  return (
    <main className="h-screen overflow-hidden bg-[#fafafa] text-neutral-950">
      <div className="flex h-full flex-col">
        <Editor initialMarkdown={sampleMarkdown} />
      </div>
    </main>
  );
}
