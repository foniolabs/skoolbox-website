"use client";

import { useState } from "react";
import { BookOpen, FileDown, HelpCircle, ListChecks, NotebookPen, Printer, ScrollText } from "lucide-react";
import { docs, Page } from "./docs";

const about = [
  [NotebookPen, "Objectives, content, evaluation and assignment."],
  [BookOpen, "Timed steps: what you do, what pupils do."],
  [ListChecks, "First or second test: objective, essay or both."],
  [ScrollText, "A full term paper with your school’s logo on top."],
  [HelpCircle, "A few questions to close a lesson."],
] as const;

export default function ProductTabs() {
  const [open, setOpen] = useState(0);
  const doc = docs[open];

  const move = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (open + step + docs.length) % docs.length;
    setOpen(next);
    document.getElementById(`tab-${docs[next].id}`)?.focus();
  };

  return (
    <div className="mt-8 grid gap-3 lg:grid-cols-[290px_1fr]">
      <div role="tablist" aria-label="What SkoolBox writes" aria-orientation="vertical" className="grid content-start gap-1.5 sm:grid-cols-2 lg:grid-cols-1" onKeyDown={move}>
        {docs.map((d, i) => {
          const [Icon, text] = about[i];
          const on = i === open;
          return (
            <button
              key={d.id}
              id={`tab-${d.id}`}
              role="tab"
              aria-selected={on}
              aria-controls="document-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setOpen(i)}
              className={`flex items-start gap-3 rounded-xl p-3.5 text-left transition-colors duration-200 ${
                on ? "bg-sky-soft text-ink" : "text-ink hover:bg-page"
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${on ? "bg-brand text-white" : "bg-page text-brand"}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[15px] font-semibold tracking-[-0.01em]">{d.label}</span>
                <span className="mt-0.5 block text-[13px] text-body">{text}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="document-panel"
        role="tabpanel"
        aria-labelledby={`tab-${doc.id}`}
        className="relative overflow-hidden rounded-2xl bg-sky-soft px-4 pt-5 sm:px-10 sm:pt-8"
      >
        <div key={doc.id} className="swap mx-auto min-h-[400px] max-w-xl rounded-t-xl bg-white p-5 shadow-window sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3.5">
            <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-xs font-semibold text-brand">{doc.label}</span>
            <span className="flex gap-3.5 text-xs font-medium text-body">
              <span className="flex items-center gap-1.5"><FileDown className="h-3.5 w-3.5" aria-hidden="true" /> Word</span>
              <span className="hidden items-center gap-1.5 sm:flex"><FileDown className="h-3.5 w-3.5" aria-hidden="true" /> PDF</span>
              <span className="flex items-center gap-1.5"><Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print</span>
            </span>
          </div>
          <Page doc={doc} />
        </div>
      </div>
    </div>
  );
}
