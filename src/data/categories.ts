// Hand-edited (not generated). Extra categories layered on top of each project's
// type (website / app / game). A project can be in several categories and still
// keep its normal type tab. Each category becomes a filter tab on the home page.
//
// `slugs` = main portfolio cards (by slug), `more` = "Also built" rows (by name).

export interface Category {
  id: string;
  label: string;
  slugs: string[];
  more: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "education",
    label: "Education",
    slugs: [
      "pythonwithkaran",
      "periodic-table-explorer",
      "smart-paper-generator",
      "pyboss",
      "ncert-math-formulas",
      "tallhour",
      "abeeloo",
      "reasonmaster-india",
      "seminarkaran",
    ],
    more: [
      "PyKaksha",
      "TriScienceFusion",
      "Smart Paper Generator (Android)",
      "ReasonMaster",
      "Moti Rhyme Time",
      "Smart Attendance",
      "Math Tables",
      "ClassLedger",
      "Rozgaar Ready",
      "StudyForge",
      "Reasoning Tips & Tricks",
      "PWK Python IDE",
      "NCERT Physics Formulas Hub",
      "NCERT Chemistry Formulas Hub",
      "NCERT Biology Formulas",
      "TeachMate AI",
      "ABC Wonderland / Alphabet Adventure",
    ],
  },
  {
    id: "kids",
    label: "Kids",
    slugs: ["abeeloo"],
    more: ["Moti Rhyme Time", "GoliMoli (TouchLock)", "ABC Wonderland / Alphabet Adventure"],
  },
  {
    id: "puzzle",
    label: "Puzzle games",
    slugs: ["pyboss", "blink-and-remember", "mithai-merge"],
    more: ["Color Sort", "ArrowFlow: Escape the Grid", "Solitaire"],
  },
  {
    id: "tools",
    label: "Tools & Utilities",
    slugs: ["fontzyle", "tallhour", "klipnest"],
    more: [
      "OctaCalc",
      "QR Scanner Pro",
      "PDF Utility",
      "PaprlyPDF",
      "ScanLite AI",
      "REMIND ME",
      "GoliMoli (TouchLock)",
      "Smart Alarm",
      "ExpenseTracker",
      "BMI & Health Calculator",
      "EMI Calculator",
      "ClassLedger",
      "ShelfBook: Stock & Billing",
      "Folio PDF",
      "Pixloryn",
      "Kosh",
      "Sakhi – Period & Pregnancy Tracker",
      "ResumeBuilder",
      "Age & Date Calculator",
      "Unit Converter Pro",
    ],
  },
  {
    id: "business",
    label: "Business",
    slugs: ["dadawala-clothing-shop", "business-website-designs"],
    more: ["Dhanlaxmi Textiles", "ShelfBook: Stock & Billing"],
  },
];

/** Category ids a project belongs to (main card by slug, "Also built" row by name). */
export const categoriesOf = (p: { slug?: string; name: string }) =>
  CATEGORIES.filter((c) => (p.slug ? c.slugs.includes(p.slug) : c.more.includes(p.name))).map((c) => c.id);

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
