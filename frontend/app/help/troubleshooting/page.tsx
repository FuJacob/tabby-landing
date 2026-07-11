import type { Metadata } from "next";
import {
  ArticleSection,
  CheckItem,
  CheckList,
  KeyTakeaway,
  TextLink,
} from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/troubleshooting");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function TroubleshootingPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpToc items={[
        { href: "#first-checks", label: "First checks" },
        { href: "#no-suggestions", label: "No suggestions anywhere" },
        { href: "#one-app", label: "Only one app fails" },
        { href: "#placement", label: "Popup or misplaced text" },
        { href: "#model", label: "Model problems" },
        { href: "#slow", label: "Slow or resource-heavy" },
        { href: "#report", label: "Report a useful bug" },
      ]} />

      <ArticleSection id="first-checks" title="start with the smallest test">
        <KeyTakeaway>
          Test a plain field in Notes or TextEdit first. If that works, Cotabby is
          configured globally and the remaining problem is specific to an app,
          website, field type, or display mode.
        </KeyTakeaway>
        <CheckList>
          <CheckItem>Confirm Enable Globally is on.</CheckItem>
          <CheckItem>Confirm the current application is not in Disabled Apps.</CheckItem>
          <CheckItem>Confirm Accessibility and Input Monitoring say Granted.</CheckItem>
          <CheckItem>Confirm Apple Intelligence is available or the selected GGUF model says ready.</CheckItem>
          <CheckItem>Quit competing autocomplete utilities while testing.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="no-suggestions" title="nothing appears anywhere">
        <ol className="space-y-4">
          <li><strong className="text-ink">1. Check permissions.</strong> Open Cotabby Settings → Permissions. Both required rows must show Granted.</li>
          <li><strong className="text-ink">2. Check the engine.</strong> Open Engine &amp; Model and confirm the Apple runtime is available or the local model is loaded.</li>
          <li><strong className="text-ink">3. Use a normal field.</strong> Passwords, passcodes, card fields, and other secure inputs are intentionally ignored.</li>
          <li><strong className="text-ink">4. Relaunch after permission changes.</strong> macOS can require the app process to restart before a new grant takes effect.</li>
          <li><strong className="text-ink">5. Replay onboarding.</strong> Settings → General → Open Welcome Guide walks through the required state again.</li>
        </ol>
        <p>
          Follow the complete <TextLink href="/help/permissions">permission recovery steps</TextLink>
          {" "}if a row remains stuck.
        </p>
      </ArticleSection>

      <ArticleSection id="one-app" title="one app or website stays quiet">
        <p>
          Custom browser, Electron, and canvas-based editors expose different
          Accessibility trees. First confirm the app is not disabled, then test a
          standard input on another website in the same browser.
        </p>
        <CheckList>
          <CheckItem>Restart the affected app after granting Accessibility.</CheckItem>
          <CheckItem>Try its plain-text field before its rich-text or canvas editor.</CheckItem>
          <CheckItem>In VS Code or Cursor, keep integrated terminal suggestions off unless you intentionally enabled them.</CheckItem>
          <CheckItem>Check the current <TextLink href="/mac-app-compatibility">compatibility reference</TextLink>.</CheckItem>
        </CheckList>
        <HelpCallout title="Secure fields are not a compatibility bug">
          Cotabby deliberately declines password and other sensitive inputs even
          when the surrounding app otherwise works.
        </HelpCallout>
      </ArticleSection>

      <ArticleSection id="placement" title="popup or misplaced ghost text">
        <p>
          Automatic display uses inline ghost text when the host reports reliable
          caret geometry and a popup card when it does not. A popup is therefore
          sometimes the safe fallback, not a failure.
        </p>
        <p>
          Open Settings → Appearance → Suggestion Display to try Automatic,
          Inline, or Popup. If text remains badly positioned, record the app,
          exact field, macOS version, and which display mode was active.
        </p>
      </ArticleSection>

      <ArticleSection id="model" title="model download or loading fails">
        <CheckList>
          <CheckItem>Confirm enough free disk space remains for the selected file.</CheckItem>
          <CheckItem>Cancel and retry an interrupted download from Engine &amp; Model.</CheckItem>
          <CheckItem>Open the models folder and confirm the file ends in <code>.gguf</code>.</CheckItem>
          <CheckItem>Use Refresh after adding or removing a model outside Cotabby.</CheckItem>
          <CheckItem>Try tabby-2-nano or mini if a larger model exceeds available memory.</CheckItem>
        </CheckList>
        <p>
          Apple Intelligence requires no GGUF download, but it must be enabled and
          available for the Mac, OS version, language, and region.
        </p>
      </ArticleSection>

      <ArticleSection id="slow" title="suggestions feel slow or heavy">
        <p>
          Larger models consume more memory and can finish after you have already
          typed past the suggestion. Start with a smaller model before changing
          every timing control at once.
        </p>
        <CheckList>
          <CheckItem>Try tabby-2-mini, then nano if memory pressure remains high.</CheckItem>
          <CheckItem>Enable Fast Mode to skip screenshot/OCR context.</CheckItem>
          <CheckItem>Disable clipboard or app context temporarily to isolate context work.</CheckItem>
          <CheckItem>Use Settings → Performance for live CPU/memory and opt-in request timing.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="report" title="send a useful report">
        <p>
          Include Cotabby version, macOS version, Mac model, engine and model,
          app and version, website or editor, display mode, and the shortest steps
          that reproduce the problem. Never attach private writing or screenshots
          containing sensitive information.
        </p>
        <p>
          Submit it through <TextLink href="/feedback">Cotabby feedback</TextLink>
          {" "}or open a public issue in the{" "}
          <TextLink href="https://github.com/FuJacob/cotabby/issues">GitHub repository</TextLink>.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
