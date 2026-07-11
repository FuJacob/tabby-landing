import { SHIPPED_RELEASE } from "./product-facts.ts";

export type HelpCategory = "Start here" | "Using Cotabby" | "Settings" | "Support";

export type HelpArticle = {
  path: `/help/${string}`;
  title: string;
  heading: string;
  description: string;
  summary: string;
  category: HelpCategory;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  related: readonly `/help/${string}`[];
};

const PUBLISHED = "2026-07-10";

export const HELP_ARTICLES = [
  {
    path: "/help/getting-started",
    title: "Getting Started with Cotabby on Mac",
    heading: "get Cotabby suggesting in a few minutes",
    description:
      "Install Cotabby, grant the required macOS permissions, choose a local AI engine, and accept your first autocomplete suggestion on Mac.",
    summary: "Install, grant permissions, choose an engine, and test your first suggestion.",
    category: "Start here",
    readingTime: "7 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/permissions", "/help/engines-and-models", "/help/shortcuts"],
  },
  {
    path: "/help/troubleshooting",
    title: "Troubleshoot Cotabby Autocomplete on Mac",
    heading: "fix missing, slow, or misplaced suggestions",
    description:
      "Troubleshoot Cotabby when suggestions do not appear, permissions are missing, a model will not load, or autocomplete behaves differently in one Mac app.",
    summary: "A symptom-first checklist for suggestions, permissions, models, and app compatibility.",
    category: "Support",
    readingTime: "10 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/permissions", "/help/engines-and-models", "/help/getting-started"],
  },
  {
    path: "/help/shortcuts",
    title: "Cotabby Keyboard Shortcuts and Acceptance Modes",
    heading: "accept exactly as much autocomplete as you want",
    description:
      "Learn Cotabby's Tab, backtick, and Esc shortcuts, switch word or phrase acceptance modes, rebind keys, and configure a global toggle shortcut.",
    summary: "Accept one word or a whole suggestion, dismiss ghost text, and rebind every key.",
    category: "Using Cotabby",
    readingTime: "5 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/getting-started", "/help/writing-and-context", "/help/troubleshooting"],
  },
  {
    path: "/help/engines-and-models",
    title: "Choose a Cotabby AI Engine and Local Model",
    heading: "choose the right local autocomplete engine",
    description:
      "Compare Apple Intelligence and local GGUF engines in Cotabby, choose a curated model, import your own GGUF, or use models already stored by LM Studio.",
    summary: "Apple Intelligence, curated GGUF models, custom downloads, Hugging Face, and LM Studio.",
    category: "Settings",
    readingTime: "9 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/getting-started", "/help/writing-and-context", "/help/troubleshooting"],
  },
  {
    path: "/help/permissions",
    title: "Grant Cotabby macOS Permissions Safely",
    heading: "grant only the permissions each feature needs",
    description:
      "Understand and grant Cotabby's Accessibility, Input Monitoring, and optional Screen Recording permissions for system-wide Mac autocomplete.",
    summary: "What each macOS permission enables, how to grant it, and how to recover a stale grant.",
    category: "Start here",
    readingTime: "6 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/getting-started", "/help/troubleshooting", "/help/writing-and-context"],
  },
  {
    path: "/help/writing-and-context",
    title: "Customize Cotabby Writing and Context Settings",
    heading: "tune suggestions without giving up control",
    description:
      "Configure Cotabby suggestion length, languages, typo correction, multiline output, Fast Mode, clipboard context, app context, and extended context.",
    summary: "Length, languages, spelling, multiline output, Fast Mode, and optional context sources.",
    category: "Settings",
    readingTime: "8 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/shortcuts", "/help/permissions", "/help/engines-and-models"],
  },
  {
    path: "/help/emoji",
    title: "Use Cotabby Inline Emoji Autocomplete",
    heading: "find and insert emoji without opening a picker",
    description:
      "Type colon emoji searches with Cotabby, accept a result inline, choose preferred skin tone and people variants, and reset emoji ranking history.",
    summary: "Search with a colon, accept inline, and personalize variants and ranking.",
    category: "Using Cotabby",
    readingTime: "4 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/shortcuts", "/help/inline-macros", "/help/troubleshooting"],
  },
  {
    path: "/help/inline-macros",
    title: "Cotabby Inline Macros for Math, Units, Dates, and More",
    heading: "calculate and convert directly in any text field",
    description:
      "Use Cotabby slash macros for offline arithmetic, unit and approximate currency conversion, dates, times, random numbers, dice, coin flips, and UUIDs.",
    summary: "A complete slash-macro reference for calculations, conversions, dates, and generators.",
    category: "Using Cotabby",
    readingTime: "7 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/shortcuts", "/help/emoji", "/help/writing-and-context"],
  },
  {
    path: "/help/install-update-uninstall",
    title: "Install, Update, or Uninstall Cotabby on Mac",
    heading: "install cleanly and remove only what you choose",
    description:
      "Install Cotabby with Homebrew or a DMG, update the Mac app, revoke permissions, delete downloaded GGUF models, and completely uninstall Cotabby.",
    summary: "Homebrew and DMG installation, updates, model cleanup, permissions, and removal.",
    category: "Support",
    readingTime: "6 minute read",
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    related: ["/help/getting-started", "/help/permissions", "/help/troubleshooting"],
  },
] as const satisfies readonly HelpArticle[];

export const HELP_CATEGORIES: readonly HelpCategory[] = [
  "Start here",
  "Using Cotabby",
  "Settings",
  "Support",
];

export function getHelpArticle(path: HelpArticle["path"]): HelpArticle {
  const article = HELP_ARTICLES.find((candidate) => candidate.path === path);
  if (!article) throw new Error(`Unknown help article: ${path}`);
  return article;
}

export function formatHelpDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export const HELP_RELEASE_LABEL = SHIPPED_RELEASE.version;
