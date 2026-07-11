import type { Metadata } from "next";
import { ContentPageShell } from "@/app/components/layout/content-page-shell";
import {
  ArticleJsonLd,
  ArticleSection,
  CheckItem,
  CheckList,
  KeyTakeaway,
  TextLink,
} from "@/app/components/content/seo-article";
import { pageMeta } from "@/app/lib/metadata";

const PATH = "/mac-app-compatibility";
const TITLE = "Cotabby Mac App Compatibility - Browsers, Mail, Slack";
const DESCRIPTION =
  "See where Cotabby's local AI autocomplete works on macOS, including native apps, browsers, and Electron editors, plus intentional exclusions and fixes.";
const PUBLISHED = "2026-06-21";
const MODIFIED = "2026-07-10";

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
});

const APP_GROUPS = [
  {
    group: "Native macOS apps",
    examples: "Mail, Notes, Messages, TextEdit",
    status: "Best supported",
    behavior: "Standard AppKit and SwiftUI fields usually expose text and caret geometry directly.",
  },
  {
    group: "Browsers",
    examples: "Safari, Chrome, Arc, Firefox",
    status: "Varies by website",
    behavior: "Normal inputs work most reliably; rich-text and canvas editors can expose less geometry.",
  },
  {
    group: "Electron apps",
    examples: "Slack, Discord, Notion, Linear, Obsidian",
    status: "Generally supported",
    behavior: "Works when the embedded editor exposes its text and selection through macOS Accessibility.",
  },
  {
    group: "Office and email",
    examples: "Outlook, Gmail, Google Docs",
    status: "Editor-dependent",
    behavior: "Native and standard browser fields work; document canvases and custom editors can vary.",
  },
  {
    group: "Code editors",
    examples: "VS Code, Cursor",
    status: "Surface-dependent",
    behavior: "Editor and chat fields can suggest; integrated terminals are off by default.",
  },
  {
    group: "Secure input",
    examples: "Passwords, passcodes, card fields",
    status: "Intentionally excluded",
    behavior: "Cotabby declines fields that macOS or its safety checks identify as sensitive.",
  },
  {
    group: "Standalone terminals",
    examples: "Terminal, iTerm2, Ghostty",
    status: "Intentionally excluded",
    behavior: "Shell completion and command shortcuts take priority over autocomplete.",
  },
] as const;

export default function MacAppCompatibilityPage() {
  return (
    <ContentPageShell
      eyebrow="Compatibility reference"
      title="where Cotabby autocomplete works on macOS"
      description="Cotabby works through the macOS accessibility system rather than an extension for each app. Standard text fields are the most reliable; custom web editors can expose different behavior."
      updatedAt="July 10, 2026"
      updatedAtIso={MODIFIED}
      readingTime="8 minute read"
    >
      <ArticleJsonLd path={PATH} headline={TITLE} description={DESCRIPTION} datePublished={PUBLISHED} dateModified={MODIFIED} />

      <ArticleSection id="summary" title="compatibility at a glance">
        <KeyTakeaway>
          Cotabby supports most editable text fields in native Mac apps,
          Chromium and Safari browsers, and Electron apps. It intentionally
          stays out of password fields and terminals.
        </KeyTakeaway>
        <div className="overflow-x-auto border-y-2 border-line">
          <table className="w-full min-w-[56rem] text-left text-sm sm:text-base">
            <thead className="bg-surface-3 text-ink"><tr><th className="px-4 py-4">App type</th><th className="px-4 py-4">Examples</th><th className="px-4 py-4">Status</th><th className="px-4 py-4">Expected behavior</th></tr></thead>
            <tbody className="divide-y divide-line-soft">
              {APP_GROUPS.map((row) => (
                <tr key={row.group} className="align-top">
                  <th className="px-4 py-4 font-bold text-ink">{row.group}</th>
                  <td className="px-4 py-4">{row.examples}</td>
                  <td className="px-4 py-4 font-semibold text-ink">{row.status}</td>
                  <td className="px-4 py-4">{row.behavior}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-subtle">
          Status describes field behavior in the public release, not certification
          of every version of each third-party app. Report exact app and editor
          versions when behavior differs.
        </p>
      </ArticleSection>

      <ArticleSection id="display" title="inline text or a popup card">
        <p>
          Cotabby&apos;s Automatic display mode uses inline ghost text when the app
          exposes reliable caret geometry. When geometry is estimated or unstable,
          a popup card near the field can be the safer presentation.
        </p>
        <p>
          A popup therefore does not mean the field is unsupported. Open Settings
          → Appearance → Suggestion Display to compare Automatic, Inline, and Popup
          for a specific editor.
        </p>
      </ArticleSection>

      <ArticleSection id="how" title="why apps behave differently">
        <p>
          Native fields usually expose the current text, selection, and cursor
          position directly to macOS. Cotabby can use that data to request and
          position a suggestion.
        </p>
        <p>
          Browsers and Electron apps add another layer. A standard HTML input or
          textarea generally maps cleanly to macOS accessibility. Rich-text
          editors may split a paragraph into many elements or manage the cursor
          in JavaScript, so available context and ghost-text placement can
          differ from site to site.
        </p>
      </ArticleSection>

      <ArticleSection id="troubleshoot" title="if suggestions do not appear">
        <CheckList>
          <CheckItem>Confirm Cotabby is enabled globally and the current app is not disabled.</CheckItem>
          <CheckItem>Check Accessibility and Input Monitoring under System Settings, then Privacy &amp; Security.</CheckItem>
          <CheckItem>Place the cursor in a normal editable field and type a complete phrase.</CheckItem>
          <CheckItem>Quit and reopen the affected app after granting permissions.</CheckItem>
          <CheckItem>Test Notes or TextEdit to separate an app-specific issue from a global setup issue.</CheckItem>
          <CheckItem>Verify the selected model has completed downloading and is running.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="exclusions" title="intentional exclusions">
        <p>
          Cotabby does not activate in password fields. It also stays out of
          terminals, where intercepting Tab or backtick would conflict with
          command-line behavior and shell completion.
        </p>
        <p>
          Individual applications can be disabled from Cotabby Settings. This
          is useful for editors with specialized keyboard behavior or for apps
          where you simply do not want automatic suggestions.
        </p>
        <p>
          VS Code and Cursor integrated terminals have a separate opt-in setting.
          Keeping them off does not disable normal editor or chat fields in the
          same application.
        </p>
      </ArticleSection>

      <ArticleSection id="report" title="report a compatibility issue">
        <p>
          A useful report includes the app name and version, macOS version,
          Cotabby version, editor or website, selected model engine, and the
          smallest sequence that reproduces the problem. Do not include private
          writing or screenshots containing sensitive text.
        </p>
        <p>
          Submit a report through <TextLink href="/feedback">Cotabby feedback</TextLink>
          {" "}or open a public issue in the{" "}
          <TextLink href="https://github.com/FuJacob/cotabby/issues">GitHub repository</TextLink>.
          For data-flow questions, read the <TextLink href="/security">security page</TextLink>.
        </p>
        <p>
          For symptom-by-symptom checks, use the{" "}
          <TextLink href="/help/troubleshooting">Cotabby troubleshooting guide</TextLink>.
        </p>
      </ArticleSection>
    </ContentPageShell>
  );
}
