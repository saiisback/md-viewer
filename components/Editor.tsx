"use client";

import { useActionState, useState } from "react";
import { saveMarkdown, type SaveMarkdownState } from "@/app/actions";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

type EditorProps = {
  initialMarkdown: string;
};

const initialState: SaveMarkdownState = {};

export function Editor({ initialMarkdown }: EditorProps) {
  const [state, formAction, isPending] = useActionState(
    saveMarkdown,
    initialState,
  );
  const [content, setContent] = useState(initialMarkdown);
  const [leftWidth, setLeftWidth] = useState(50);
  const sharePath = state.slug ? `/m/${state.slug}` : "";

  function startResize(event: React.PointerEvent<HTMLButtonElement>) {
    const container = event.currentTarget.parentElement;

    if (!container) {
      return;
    }

    const bounds = container.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);

    function move(pointerEvent: PointerEvent) {
      const nextWidth =
        ((pointerEvent.clientX - bounds.left) / bounds.width) * 100;
      setLeftWidth(Math.min(75, Math.max(25, nextWidth)));
    }

    function stop() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop, { once: true });
  }

  return (
    <form
      action={formAction}
      className="grid h-full min-h-0 w-full grid-rows-[56px_minmax(0,1fr)] overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm"
    >
      <header className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5">
        <div className="flex items-center gap-3">
          <h1 className="whitespace-nowrap text-sm font-semibold text-neutral-950">
            MD Viewer
          </h1>
          {state.error ? (
            <p className="text-sm font-medium text-red-600">{state.error}</p>
          ) : sharePath ? (
            <a
              href={sharePath}
              className="break-all text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-950"
              target="_blank"
            >
              {sharePath}
            </a>
          ) : null}
        </div>

        <div className="flex shrink-0 gap-2">
          <input
            name="slug"
            placeholder="slug"
            className="h-9 w-44 rounded-sm border border-neutral-200 bg-white px-3 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-500"
          />
          <button
            type="submit"
            disabled={isPending}
            className="h-9 rounded-sm bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            {isPending ? "Sharing..." : "Share link"}
          </button>
        </div>
      </header>

      <div
        className="hidden min-h-0 grid-cols-[var(--left)_8px_minmax(0,1fr)] overflow-hidden lg:grid"
        style={{ "--left": `${leftWidth}%` } as React.CSSProperties}
      >
        <label className="flex min-h-0 flex-col">
          <span className="flex h-9 shrink-0 items-center border-b border-neutral-200 bg-neutral-50 px-4 text-xs font-medium text-neutral-500">
            Paste
          </span>
          <textarea
            name="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            spellCheck={false}
            className="min-h-0 flex-1 resize-none bg-white p-5 font-mono text-[15px] leading-7 outline-none"
          />
        </label>

        <button
          type="button"
          aria-label="Resize editor panes"
          onPointerDown={startResize}
          className="cursor-col-resize border-x border-neutral-200 bg-neutral-50 outline-none transition hover:bg-neutral-100 focus:outline-none focus-visible:outline-none"
        />

        <div className="flex min-h-0 flex-col">
          <div className="flex h-9 shrink-0 items-center border-b border-neutral-200 bg-neutral-50 px-4 text-xs font-medium text-neutral-500">
            Preview
          </div>
          <div className="markdown-body flex-1 overflow-auto p-5">
            <MarkdownRenderer content={content || "Nothing to preview yet."} />
          </div>
        </div>
      </div>

      <div className="grid min-h-0 overflow-hidden lg:hidden">
        <label className="flex min-h-0 flex-col border-b border-neutral-200">
          <span className="flex h-9 shrink-0 items-center border-b border-neutral-200 bg-neutral-50 px-4 text-xs font-medium text-neutral-500">
            Paste
          </span>
          <textarea
            name="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            spellCheck={false}
            className="min-h-[38vh] resize-none bg-white p-4 font-mono text-[15px] leading-7 outline-none"
          />
        </label>
        <div className="flex min-h-0 flex-col">
          <div className="flex h-9 shrink-0 items-center border-b border-neutral-200 bg-neutral-50 px-4 text-xs font-medium text-neutral-500">
            Preview
          </div>
          <div className="markdown-body flex-1 overflow-auto p-4">
            <MarkdownRenderer content={content || "Nothing to preview yet."} />
          </div>
        </div>
      </div>
    </form>
  );
}
