import { ArrowDown, ArrowUpRight, Plus, WifiOff } from "lucide-react";
import { WEB_APP_URL, WINDOWS_DOWNLOAD_URL, WINDOWS_SIZE } from "@/lib/download";
import CheckDemo from "@/components/site/CheckDemo";
import ProductTabs from "@/components/site/ProductTabs";
import HeroPapers from "@/components/site/HeroPapers";

const EMAIL = "hello@skoolbox.xyz";
const MAILTO = `mailto:${EMAIL}?subject=SkoolBox%20for%20our%20school`;

const nav = [
  ["What it writes", "#writes"],
  ["Checking", "#checking"],
  ["Offline", "#offline"],
  ["Questions", "#questions"],
];

const faqs = [
  ["Does it really work without internet?", "Yes. Once it is installed, SkoolBox does all its writing on your own laptop. You only need internet to download it, and a colleague can also give it to you on a flash drive."],
  ["What laptop do I need?", "A Windows laptop. Older machines work more slowly. On our test laptop a five-question quiz takes about a minute and a full lesson note can take 10 minutes or more."],
  ["Can it make mistakes?", "Yes, and we would rather say so. That is why every document starts as Not checked, and stays that way on paper until you have read it and corrected what needs correcting."],
  ["Which classes is it for?", "Nursery 1 to SS3. You choose the class, the subject and the topic."],
  ["Do pupils use it?", "No. This version is for teachers and head teachers only."],
  ["Where are my documents kept?", "On your laptop, under My Documents in the app. You can also save any of them as Word or PDF, or print them."],
];

const wrap = "mx-auto w-full max-w-[1080px] px-5 sm:px-8";
const h2 = "text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.035em] md:text-[2.2rem]";

/** The one yellow button on the page, kept for the download. */
function Cta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-sun px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-sun-dark sm:h-9"
    >
      {children}
      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

/** A detail of the teacher painting, set inside a sentence. */
function Snip({ position, size }: { position: string; size: string }) {
  return (
    <span
      aria-hidden="true"
      className="mx-1 inline-block h-[0.86em] w-[1.5em] rounded-full bg-cover align-[-0.08em]"
      style={{ backgroundImage: "url(/art/teacher.webp)", backgroundPosition: position, backgroundSize: size }}
    />
  );
}

export default function Home() {
  return (
    <>
      <main id="top">
        {/* The board */}
        <section>
          <div className="relative flex min-h-[min(100svh,800px)] flex-col overflow-hidden bg-[#F8F6F0] bg-cover bg-center text-ink" style={{ backgroundImage: "url(/art/board-light.webp)" }}>
            <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
              <a href="#top" className="flex items-center gap-2 text-[15px] font-bold tracking-[-0.03em]">
                <img src="/logo.svg" alt="" className="h-7 w-7" />
                SkoolBox
              </a>
              <nav aria-label="Main" className="hidden gap-8 text-[13px] font-medium text-body lg:flex">
                {nav.map(([label, href]) => (
                  <a key={href} href={href} className="py-3 transition-colors hover:text-ink">
                    {label}
                  </a>
                ))}
              </nav>
              <a href="#download" className="inline-flex h-9 items-center rounded-full bg-brand px-4 text-[13px] font-medium text-white sm:h-8 transition-colors hover:bg-brand-dark">
                Download
              </a>
            </header>

            <img src="/art/sketch-science.webp" alt="" className="pointer-events-none absolute left-[5%] top-[16%] hidden w-[20%] max-w-[290px] opacity-60 lg:block" />
            <img src="/art/sketch-maths.webp" alt="" className="pointer-events-none absolute right-[5%] top-[16%] hidden w-[20%] max-w-[290px] opacity-60 lg:block" />

            <div className="relative z-10 mx-auto max-w-[720px] px-5 pt-10 text-center lg:pt-12">
              <h1 className="text-[clamp(1.6rem,7.6vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[2.5rem] lg:text-[3rem]">
                Plan your lessons.
                <span className="block whitespace-nowrap text-brand">Keep your evenings.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-[27rem] text-[15px] leading-relaxed text-body">
                SkoolBox drafts your lesson notes, plans, tests, exams and quizzes on your own laptop, with or without internet.
                You check, correct and print.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <Cta href="#download">Download for Windows</Cta>
                <a href="#checking" className="inline-flex h-10 items-center rounded-full bg-white px-4 text-[13px] font-medium ring-1 ring-line sm:h-9 transition-colors hover:ring-brand">
                  Try the checking step
                </a>
              </div>
            </div>

            {/* Papers standing in the chalk tray */}
            <div className="relative mt-auto h-[420px] sm:h-[404px]">
              <HeroPapers />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[132px] bg-[length:auto_100%] bg-center" style={{ backgroundImage: "url(/art/ledge.webp)", backgroundSize: "max(100%,1320px) 100%" }} />
            </div>
          </div>
        </section>

        <p className={`${wrap} pt-6 text-center text-[13px] text-body`}>
          Piloting with <strong className="font-semibold text-ink">Firm Foundation and Dominion Academy</strong>, Jos
        </p>

        {/* Why */}
        <section className={`${wrap} py-16 md:py-24`}>
          <p className="mx-auto max-w-[720px] text-center text-[1.35rem] font-semibold leading-[1.3] tracking-[-0.03em] md:text-[2rem]">
            The closing bell rings <Snip position="13% 62%" size="620%" /> and a teacher’s second job begins.{" "}
            <span className="text-[#66758F]">
              Notes to write <Snip position="42% 66%" size="420%" /> tests to set, answers to work out. We built SkoolBox to
              take the first draft off your hands.
            </span>
          </p>

          <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr]">
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-cover md:row-span-2" style={{ backgroundImage: "url(/art/teacher.webp)", backgroundPosition: "50% 20%" }}>
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-4">
                <p className="text-xl font-semibold tracking-[-0.03em]">Nursery 1 to SS3</p>
                <p className="mt-1 text-[13px] text-body">Pick the class, subject and topic. SkoolBox writes to that level.</p>
              </div>
            </div>
            <div className="flex min-h-[180px] flex-col justify-between rounded-2xl bg-sky-soft p-5">
              <p className="text-[13px] font-semibold">A five-question quiz</p>
              <div>
                <p className="text-3xl font-semibold tracking-[-0.04em]">1 minute</p>
                <p className="mt-1 text-[13px]">About how long it takes to write on our test laptop.</p>
              </div>
            </div>
            <div className="flex min-h-[180px] flex-col justify-between rounded-2xl bg-page p-5">
              <WifiOff className="h-5 w-5 text-brand" aria-hidden="true" />
              <div>
                <p className="text-lg font-semibold tracking-[-0.03em]">No internet needed to write</p>
                <p className="mt-1 text-[13px] text-body">It writes on the laptop itself.</p>
              </div>
            </div>
            <div className="grid gap-5 rounded-2xl bg-page p-5 md:col-span-1 lg:col-span-2 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-lg font-semibold tracking-[-0.03em]">On paper, the way your school wants it</p>
                <p className="mt-1 max-w-md text-[13px] text-body">Exam papers carry your school’s logo and name. Print it straight away, or save it as Word or PDF. Answers start on their own page.</p>
              </div>
              <div className="flex gap-2">
                {["Word", "PDF", "Print"].map((f) => (
                  <span key={f} className="rounded-lg bg-white px-3.5 py-2 text-[13px] font-medium">{f}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What it writes */}
        <section id="writes" className={`${wrap} scroll-mt-10 pb-16 md:pb-24`}>
          <div className="grid items-end gap-3 lg:grid-cols-[1.3fr_1fr]">
            <h2 className={h2}>Five papers every teacher knows</h2>
            <p className="max-w-xs text-[15px] text-body lg:justify-self-end">Tell it the topic and watch the page fill up. Then make it yours.</p>
          </div>
          <ProductTabs />
        </section>

        {/* Checking */}
        <section id="checking">
          <div className="bg-page py-16 md:py-20">
            <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}>
              <div>
                <h2 className={h2}>It writes the draft. You have the last word.</h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-body">
                  No AI gets every answer right, and children should never be the ones to find out. If nine questions are good and
                  one is wrong, click the wrong one and fix it. There is no need to start again.
                </p>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-body">
                  Until you mark a paper as checked, it prints with a clear note that says it has not been.
                </p>
                <p className="mt-5 text-[13px] font-semibold text-brand">Try it here: one answer is wrong.</p>
              </div>
              <CheckDemo />
            </div>
          </div>
        </section>

        {/* Offline */}
        <section id="offline">
          <div className="relative min-h-[460px] overflow-hidden bg-ink bg-cover text-white" style={{ backgroundImage: "url(/art/night.webp)", backgroundPosition: "60% 100%" }}>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/35 to-transparent" />
            <div className={`${wrap} relative py-16 md:py-20`}>
              <h2 className={`${h2} max-w-xl`}>Network gone? Keep writing.</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/85">
                SkoolBox lives on your laptop, not on a website. After you install it, you can prepare a whole week of lessons
                without buying data, and your documents stay with you.
              </p>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className={`${wrap} grid scroll-mt-10 gap-8 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <h2 className={h2}>Before you ask</h2>
            <p className="mt-3 text-[15px] text-body">
              Something else?{" "}
              <a href={MAILTO} className="font-semibold text-brand underline underline-offset-4">Write to us</a>{" "}
              or call{" "}
              <a href="tel:+2348036803974" className="whitespace-nowrap font-semibold text-brand underline underline-offset-4">0803 680 3974</a>.
            </p>
          </div>
          <div className="space-y-2">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-xl bg-page px-4 open:bg-sky-soft">
                <summary className="flex min-h-[50px] cursor-pointer list-none items-center justify-between gap-4 py-2.5 text-[15px] font-semibold tracking-[-0.01em]">
                  {q}
                  <Plus className="h-4 w-4 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-xl pb-4 text-sm leading-relaxed text-body">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Download */}
        <section id="download">
          <div className="grid overflow-hidden bg-sky-soft lg:grid-cols-2">
            <div className="px-5 py-14 sm:px-8 md:py-20 lg:ml-auto lg:w-full lg:max-w-[540px]">
              <h2 className={`${h2} max-w-sm`}>Tomorrow’s lesson can be ready tonight.</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-body">
                The download is about {WINDOWS_SIZE} because the whole assistant comes with it. Get it once, then share it around the
                staff room on a flash drive.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Cta href={WINDOWS_DOWNLOAD_URL}>Download for Windows</Cta>
                <a href={WEB_APP_URL} className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-brand sm:h-9 underline-offset-4 hover:underline">
                  Look around the demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="min-h-[280px] bg-cover" role="img" aria-label="Painting of a teacher preparing a lesson on her laptop" style={{ backgroundImage: "url(/art/teacher.webp)", backgroundPosition: "50% 35%" }} />
          </div>
        </section>
      </main>

      <footer className={`${wrap} py-8`}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-2 text-base font-bold tracking-[-0.03em]">
            <img src="/logo.svg" alt="" className="h-6 w-6" /> SkoolBox
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 text-[13px] font-medium text-body">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="py-2 hover:text-ink">{label}</a>
            ))}
            <a href={`mailto:${EMAIL}`} className="py-2 hover:text-ink">{EMAIL}</a>
          </nav>
        </div>
        <p className="mt-5 border-t border-line pt-4 text-[13px] text-muted">© {new Date().getFullYear()} SkoolBox, a Fonio Labs product. Made in Jos, Nigeria.</p>
      </footer>
    </>
  );
}
