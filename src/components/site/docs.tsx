/** Sample documents shown around the site. All written by us, with no real school data. */
export type Doc = { id: string; label: string; meta: string; title: string; body: [string, string[]][] };

export const docs: Doc[] = [
  {
    id: "note",
    label: "Lesson note",
    meta: "Basic Science, Primary 4",
    title: "The water cycle",
    body: [
      ["Objectives", ["1. Name the three main stages of the water cycle.", "2. Draw and label the cycle."]],
      ["Content", ["The sun heats water in rivers, lakes and the sea. The water rises as vapour. This is evaporation.", "High up, the vapour cools and turns back into tiny drops that form clouds. This is condensation."]],
      ["Evaluation", ["What do we call water when it rises as a gas?"]],
    ],
  },
  {
    id: "plan",
    label: "Lesson plan",
    meta: "Mathematics, JSS1, 40 minutes",
    title: "Adding fractions",
    body: [
      ["Introduction, 5 minutes", ["Teacher folds a paper into four equal parts and asks what one part is called.", "Pupils name the fraction."]],
      ["Presentation, 20 minutes", ["Teacher solves 1/4 + 2/4 on the board and explains why the bottom number stays the same.", "Pupils solve two examples in their books."]],
      ["Evaluation, 10 minutes", ["Pupils work 3/8 + 2/8 and 1/6 + 4/6 on their own."]],
    ],
  },
  {
    id: "test",
    label: "Test questions",
    meta: "English Studies, Primary 6",
    title: "Nouns and verbs",
    body: [
      ["Section A", ["1. Which of these words is a noun?", "A. run   B. market   C. quickly   D. sing", "2. Pick the verb: The farmer planted yams.", "A. farmer   B. the   C. planted   D. yams"]],
      ["Section B", ["1. Write three sentences about your school. Underline every verb."]],
      ["Answers", ["1. B   2. C"]],
    ],
  },
  {
    id: "exam",
    label: "Exam questions",
    meta: "Basic Science, Primary 6",
    title: "First term examination",
    body: [
      ["Section A: Objective", ["1. Which of these is a simple machine?", "A. Table   B. Lever   C. Window   D. Bottle", "2. Which food gives the body the most energy?", "A. Rice   B. Water   C. Salt   D. Lettuce"]],
      ["Section B: Essay", ["1. Explain how the water cycle works.", "2. Describe two simple machines used at home."]],
    ],
  },
  {
    id: "quiz",
    label: "Class quiz",
    meta: "Social Studies, Primary 5",
    title: "Our community",
    body: [
      ["Questions", ["1. What is a community?", "2. Name two people who help to keep us safe.", "3. Why do we obey traffic signs?"]],
      ["Answers", ["1. A group of people who live in the same place.", "2. Police officers and fire fighters.", "3. To prevent accidents."]],
    ],
  },
];

export function Page({ doc }: { doc: Doc }) {
  return (
    <>
      <p className="text-xs text-muted">{doc.meta}</p>
      <p className="mt-0.5 text-xl font-bold tracking-[-0.03em]">
        {doc.title}
      </p>
      <div className="mt-4 space-y-3.5 text-[13px] leading-relaxed text-body">
        {doc.body.map(([heading, lines]) => (
          <div key={heading}>
            <p className="font-bold text-ink">{heading}</p>
            {lines.map((line) => (
              <p key={line} className="whitespace-pre-wrap">{line}</p>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
