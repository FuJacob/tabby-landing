import type { Metadata } from "next";
import {
  ArticleSection,
  CheckItem,
  CheckList,
  KeyTakeaway,
  TextLink,
} from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpDemo, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";
import { SHIPPED_SHORTCUTS } from "@/app/lib/product-facts";

const ARTICLE = getHelpArticle("/help/getting-started");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function GettingStartedPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpDemo
        name="autocomplete-feature"
        label="Cotabby ghost-text autocomplete appearing in a Mac text field"
        caption="Ghost text stays separate from the document until you accept it."
      />
      <HelpToc items={[
        { href: "#requirements", label: "Check requirements" },
        { href: "#install", label: "Install Cotabby" },
        { href: "#permissions", label: "Grant permissions" },
        { href: "#engine", label: "Choose an engine" },
        { href: "#first-suggestion", label: "Test a suggestion" },
        { href: "#keys", label: "Learn the keys" },
      ]} />

      <ArticleSection id="requirements" title="before you begin">
        <KeyTakeaway>
          Cotabby needs macOS 14 or later. Apple Silicon is strongly recommended
          for local models; Apple Intelligence specifically needs a supported Mac
          running macOS 26 or later.
        </KeyTakeaway>
        <CheckList>
          <CheckItem>Use a normal administrator or standard macOS account that can grant Privacy &amp; Security permissions.</CheckItem>
          <CheckItem>Keep 1–5 GB free if you plan to download a curated GGUF model.</CheckItem>
          <CheckItem>Close any other system-wide autocomplete utility while testing Cotabby.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="install" title="1. install Cotabby">
        <p>
          The recommended Homebrew commands are:
        </p>
        <pre className="overflow-x-auto bg-ink px-5 py-4 text-sm text-white"><code>{`brew tap FuJacob/cotabby\nbrew install --cask cotabby`}</code></pre>
        <p>
          Or download the latest disk image, drag Cotabby into Applications, and
          launch it there. The complete install and removal options are in the{" "}
          <TextLink href="/help/install-update-uninstall">installation guide</TextLink>.
        </p>
      </ArticleSection>

      <ArticleSection id="permissions" title="2. grant permissions">
        <p>
          Accessibility and Input Monitoring are required. Screen Recording is
          optional and supplies extra nearby visual context. Cotabby opens the
          correct System Settings panes during onboarding.
        </p>
        <HelpCallout title="If macOS shows a stale permission">
          Quit and reopen Cotabby after changing a permission. If it still reads
          “Needs Access,” remove Cotabby from that permission list, add it again,
          and relaunch the app.
        </HelpCallout>
        <p>
          Read <TextLink href="/help/permissions">what each permission enables</TextLink>
          {" "}before granting optional access.
        </p>
      </ArticleSection>

      <ArticleSection id="engine" title="3. choose an engine">
        <p>
          Pick Apple Intelligence when it is available and you want no separate
          model download. Pick Open Source when you need macOS 14 compatibility
          or want direct control over the local GGUF model.
        </p>
        <p>
          For Open Source, start with <strong className="text-ink">tabby-2-mini</strong>
          {" "}as the balanced option. Choose nano for lower memory use; try base or
          pro only when your Mac can keep their suggestions responsive.
        </p>
        <p>
          See <TextLink href="/help/engines-and-models">engines and local models</TextLink>
          {" "}for the full tradeoff table.
        </p>
      </ArticleSection>

      <ArticleSection id="first-suggestion" title="4. test a normal field">
        <ol className="space-y-4">
          <li><strong className="text-ink">1.</strong> Open Notes or TextEdit.</li>
          <li><strong className="text-ink">2.</strong> Click a normal editable field and type a complete phrase.</li>
          <li><strong className="text-ink">3.</strong> Pause briefly after a word boundary.</li>
          <li><strong className="text-ink">4.</strong> Confirm gray ghost text appears beside the cursor.</li>
          <li><strong className="text-ink">5.</strong> Press Tab and confirm only the next word enters the document.</li>
        </ol>
        <p>
          Testing a native field first separates global setup problems from one
          browser or editor&apos;s Accessibility behavior.
        </p>
      </ArticleSection>

      <ArticleSection id="keys" title="5. learn three keys">
        <dl className="divide-y-2 divide-line-soft border-y-2 border-line">
          <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-bold text-ink">{SHIPPED_SHORTCUTS.acceptNextWord}</dt><dd>Accept the next suggested word.</dd></div>
          <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-bold text-ink">{SHIPPED_SHORTCUTS.acceptEntireSuggestion}</dt><dd>Accept the complete remaining suggestion.</dd></div>
          <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-bold text-ink">{SHIPPED_SHORTCUTS.dismiss}</dt><dd>Dismiss the suggestion. Continuing to type also dismisses it.</dd></div>
        </dl>
        <p>
          Every acceptance key is configurable. Continue with the{" "}
          <TextLink href="/help/shortcuts">shortcuts and acceptance guide</TextLink>.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
