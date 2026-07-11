import type { Metadata } from "next";
import { ArticleSection, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";
import { SHIPPED_SHORTCUTS } from "@/app/lib/product-facts";

const ARTICLE = getHelpArticle("/help/shortcuts");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function ShortcutsPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpToc items={[
        { href: "#defaults", label: "Default keys" },
        { href: "#mode", label: "Acceptance mode" },
        { href: "#rebind", label: "Rebind shortcuts" },
        { href: "#punctuation", label: "Punctuation and spaces" },
        { href: "#conflicts", label: "Resolve conflicts" },
      ]} />

      <ArticleSection id="defaults" title="default shortcuts">
        <KeyTakeaway>
          {SHIPPED_SHORTCUTS.acceptNextWord} accepts the next word, {SHIPPED_SHORTCUTS.acceptEntireSuggestion.toLowerCase()} accepts the whole remaining suggestion, and {SHIPPED_SHORTCUTS.dismiss} dismisses it. Continuing to type also rejects the visible suggestion.
        </KeyTakeaway>
        <dl className="divide-y-2 divide-line-soft border-y-2 border-line">
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]"><dt className="font-bold text-ink">Tab</dt><dd>Accept the next word by default.</dd></div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]"><dt className="font-bold text-ink">Backtick (`)</dt><dd>Accept the full remaining suggestion.</dd></div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]"><dt className="font-bold text-ink">Esc</dt><dd>Dismiss ghost text without inserting anything.</dd></div>
          <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]"><dt className="font-bold text-ink">Keep typing</dt><dd>Ignore the suggestion and continue with your own text.</dd></div>
        </dl>
      </ArticleSection>

      <ArticleSection id="mode" title="word or phrase acceptance">
        <p>
          In Settings → Shortcuts → Acceptance Mode, choose whether the main
          accept key inserts one word or a larger phrase. The separate full-
          suggestion shortcut remains available either way.
        </p>
        <p>
          Word-by-word is safer when a suggestion is only partly useful. Phrase
          acceptance is faster when you regularly want several words at once.
        </p>
      </ArticleSection>

      <ArticleSection id="rebind" title="change or clear a key">
        <ol className="space-y-4">
          <li><strong className="text-ink">1.</strong> Open Cotabby Settings → Shortcuts.</li>
          <li><strong className="text-ink">2.</strong> Choose Change beside Accept Word, Accept Entire Suggestion, or Toggle Cotabby.</li>
          <li><strong className="text-ink">3.</strong> Press the new key combination.</li>
          <li><strong className="text-ink">4.</strong> Use Reset to restore a default or Clear to unbind an action.</li>
        </ol>
        <p>
          Cotabby rejects duplicate bindings between its own actions so one key
          cannot ambiguously mean two things.
        </p>
      </ArticleSection>

      <ArticleSection id="punctuation" title="punctuation and spaces">
        <p>
          Writing settings can accept trailing commas or periods with a word and
          add a space after an accepted word. These controls affect inserted text,
          not which shortcut triggers acceptance.
        </p>
        <p>
          See <TextLink href="/help/writing-and-context">writing settings</TextLink>
          {" "}for suggestion length, multiline output, languages, and spelling.
        </p>
      </ArticleSection>

      <ArticleSection id="conflicts" title="when Tab belongs to the app">
        <HelpCallout title="Terminals and structured editors need care" tone="warning">
          Tab commonly controls shell completion, indentation, focus movement, or
          form navigation. Rebind Cotabby or disable it for that application when
          the host&apos;s Tab behavior matters more.
        </HelpCallout>
        <p>
          Use Settings → Apps to disable Cotabby for an application. Integrated
          terminals in VS Code and Cursor are off by default while editor and chat
          fields in the same app can continue suggesting.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
