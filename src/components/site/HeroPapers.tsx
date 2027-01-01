import { School } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/**
 * The four papers standing in the chalk tray, each a different document. They sit half inside the tray.
 * Point at one (or tap it, or tab to it) and it slides up in full, then drops back. The motion is in globals.css.
 */

function Label({ children }: { children: ReactNode }) {
  return <p className="inline-block rounded-full bg-sky-soft px-2 py-0.5 text-[9.5px] font-semibold text-brand">{children}</p>;
}

function Title({ children, meta }: { children: ReactNode; meta: string }) {
  return (
    <>
      <p className="mt-1.5 text-[14px] font-bold leading-tight tracking-tight">{children}</p>
      <p className="text-[9px] text-muted">{meta}</p>
    </>
  );
}

const head = "font-bold text-ink";

const note = (
  <>
    <Label>Lesson note</Label>
    <Title meta="Basic Science, Primary 4">The water cycle</Title>
    <div className="mt-2.5 space-y-2">
      <div>
        <p className={head}>Objectives</p>
        <p>1. Name the three main stages.</p>
        <p>2. Draw and label the cycle.</p>
      </div>
      <div>
        <p className={head}>Content</p>
        <p>The sun heats water in rivers, lakes and the sea. The water rises as vapour. This is evaporation.</p>
        <p className="mt-1">High up, the vapour cools into tiny drops that form clouds. This is condensation.</p>
      </div>
      <div>
        <p className={head}>Evaluation</p>
        <p>What do we call water when it rises as a gas?</p>
      </div>
    </div>
  </>
);

const steps = [
  ["5 min", "Introduction", "Fold a paper into four equal parts."],
  ["20 min", "Presentation", "Solve 1/4 + 2/4 on the board."],
  ["10 min", "Evaluation", "Pupils work 3/8 + 2/8 alone."],
  ["5 min", "Conclusion", "Mark together and correct."],
];

const plan = (
  <>
    <Label>Lesson plan</Label>
    <Title meta="Mathematics, JSS1, 40 minutes">Adding fractions</Title>
    <div className="mt-2.5 divide-y divide-line border-t border-line">
      {steps.map(([time, name, what]) => (
        <div key={name} className="grid grid-cols-[34px_1fr] gap-1.5 py-1.5">
          <p className="font-semibold text-brand">{time}</p>
          <div>
            <p className={head}>{name}</p>
            <p>{what}</p>
          </div>
        </div>
      ))}
    </div>
  </>
);

const exam = (
  <>
    <Label>Exam questions</Label>
    <div className="mt-1.5 border-b-2 border-ink/70 pb-1.5 text-center">
      <School className="mx-auto h-4 w-4 text-brand" aria-hidden="true" />
      <p className="text-[11px] font-bold uppercase leading-tight tracking-tight text-ink">Your school name</p>
    </div>
    <p className="mt-1.5 text-center text-[10.5px] font-bold text-ink">First term examination</p>
    <p className="text-center text-[9px] text-muted">English Studies, Primary 6</p>
    <div className="mt-2 space-y-1.5">
      <p className={head}>Section A: Objective</p>
      <div>
        <p>1. Which of these words is a noun?</p>
        <p className="flex justify-between pr-2"><span>A. run</span><span>B. market</span><span>C. sing</span></p>
      </div>
      <div>
        <p>2. Pick the verb: The farmer planted yams.</p>
        <p className="flex justify-between pr-2"><span>A. farmer</span><span>B. planted</span><span>C. yams</span></p>
      </div>
      <p className={head}>Section B: Essay</p>
      <p>1. Write three sentences about your school.</p>
    </div>
  </>
);

const quiz = (
  <>
    <Label>Class quiz</Label>
    <Title meta="Social Studies, Primary 5">Our community</Title>
    <ol className="mt-2.5 space-y-2">
      {["What is a community?", "Name two people who help to keep us safe.", "Why do we obey traffic signs?", "Name one place we all share."].map((q, i) => (
        <li key={q}>
          <p className="text-ink">{i + 1}. {q}</p>
          <span className="mt-2.5 block border-b border-dotted border-muted" />
        </li>
      ))}
    </ol>
  </>
);

// On phones the plan and quiz stand behind the note and exam. From tablets up all four stand in one row.
const papers = [
  { key: "plan", name: "lesson plan", page: plan, tilt: "-3deg", cls: "col-start-1 [--show:186px] md:col-start-1 md:[--show:142px]" },
  { key: "quiz", name: "class quiz", page: quiz, tilt: "3deg", cls: "col-start-2 [--show:186px] md:col-start-4 md:[--show:142px]" },
  { key: "note", name: "lesson note", page: note, tilt: "-1deg", cls: "col-start-1 [--show:118px] md:col-start-2 md:[--show:164px]" },
  { key: "exam", name: "exam paper", page: exam, tilt: "1deg", cls: "col-start-2 [--show:118px] md:col-start-3 md:[--show:164px]" },
];

export default function HeroPapers() {
  return (
    <div className="paper-tray absolute inset-x-0 bottom-[74px] z-10 grid grid-cols-[repeat(2,166px)] justify-center md:grid-cols-[repeat(4,180px)] lg:grid-cols-[repeat(4,220px)]">
      {papers.map(({ key, name, page, tilt, cls }, i) => (
        <div
          key={key}
          tabIndex={0}
          role="img"
          aria-label={`Sample ${name}`}
          className={`paper row-start-1 h-[336px] cursor-pointer overflow-hidden rounded-t-lg bg-white p-3.5 text-left text-[9.5px] leading-[1.5] text-body shadow-paper outline-none focus-visible:ring-2 focus-visible:ring-brand lg:h-[322px] lg:p-[18px] ${cls}`}
          style={{ "--tilt": tilt, "--delay": `${(3 - i) * 0.08}s` } as CSSProperties}
        >
          {page}
        </div>
      ))}
    </div>
  );
}
