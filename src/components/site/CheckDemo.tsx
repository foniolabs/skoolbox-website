"use client";

import { useState } from "react";
import { Check, Pencil, RotateCcw } from "lucide-react";

const WRONG = "Water turning into ice";
const RIGHT = "Water turning into vapour";

/** A small working copy of the app's checking step: fix the wrong answer, then mark the quiz as checked. */
export default function CheckDemo() {
  const [step, setStep] = useState<"wrong" | "fixed" | "checked">("wrong");
  const fixed = step !== "wrong";

  return (
    <div className="rounded-2xl bg-white p-5 text-ink shadow-window sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Basic Science, Primary 4</p>
          <p className="text-lg font-bold tracking-[-0.03em]">Quiz: The water cycle</p>
        </div>
        <span
          role="status"
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${step === "checked" ? "bg-[#DDF0E5] text-good" : "bg-[#FDEFD0] text-[#7A4A00]"}`}
        >
          {step === "checked" ? "Checked" : "Not checked"}
        </span>
      </div>

      <ol className="mt-4 space-y-1.5 text-sm">
        <li className="rounded-xl px-3 py-1.5">
          <p className="font-semibold">1. Where does rain come from?</p>
          <p className="text-body">From water droplets in clouds</p>
        </li>
        <li>
          <button
            type="button"
            onClick={() => step === "wrong" && setStep("fixed")}
            disabled={fixed}
            className={`w-full rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 ${
              fixed ? "border-[#BFE0CC] bg-[#F2FAF5]" : "border-dashed border-[#9DB9DC] bg-[#F6F9FD] hover:bg-sky-soft"
            }`}
          >
            <span className="block font-semibold">2. What is evaporation?</span>
            <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className={fixed ? "text-[#A33A2C] line-through" : "text-body"}>{WRONG}</span>
              {fixed && <span className="swap font-semibold text-good">{RIGHT}</span>}
            </span>
            {!fixed && (
              <span className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> This one is wrong. Click to correct it.
              </span>
            )}
          </button>
        </li>
        <li className="rounded-xl px-3 py-1.5">
          <p className="font-semibold">3. Why do living things need water?</p>
          <p className="text-body">To stay alive and grow</p>
        </li>
      </ol>

      <div className="mt-4 flex min-h-[44px] flex-wrap items-center gap-3">
        {step === "checked" ? (
          <>
            <p className="flex items-center gap-2 text-sm font-semibold text-good">
              <Check className="h-4 w-4" aria-hidden="true" /> Ready for class. 1 answer corrected by you.
            </p>
            <button type="button" onClick={() => setStep("wrong")} className="ml-auto flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-brand hover:underline">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start again
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setStep("checked")}
            disabled={!fixed}
            className="flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-[13px] font-medium text-white transition-colors hover:bg-brand-dark disabled:bg-[#E3E6EC] disabled:text-muted"
          >
            <Check className="h-4 w-4" aria-hidden="true" /> Mark as checked
          </button>
        )}
      </div>
    </div>
  );
}
