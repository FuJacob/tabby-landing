import type { Metadata } from "next";
import { ArticleSection, CheckItem, CheckList, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpDemo, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/writing-and-context");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function WritingAndContextPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpDemo
        name="autocorrect-feature"
        label="Cotabby offering an inline typo correction"
        caption="Typo corrections use the same inline acceptance flow as autocomplete."
      />
      <HelpToc items={[
        { href: "#length", label: "Suggestion length" },
        { href: "#languages", label: "Name and languages" },
        { href: "#typos", label: "Typo handling" },
        { href: "#context", label: "Context sources" },
        { href: "#fast-mode", label: "Fast Mode" },
        { href: "#multiline", label: "Multiline suggestions" },
      ]} />

      <ArticleSection id="length" title="choose a useful length">
        <KeyTakeaway>
          Short suggestions usually arrive sooner and are easier to accept
          selectively. Longer suggestions cover more of a thought but require
          more generation time and are more likely to diverge from your intent.
        </KeyTakeaway>
        <p>
          Open Settings → Writing → Length to select a preset or a custom minimum
          and maximum word range. Start short, then increase the range only after
          latency feels comfortable in normal work.
        </p>
        <p>
          Acceptance mode is separate: length controls what Cotabby generates,
          while <TextLink href="/help/shortcuts">shortcuts and acceptance</TextLink>
          {" "}control how much enters the document.
        </p>
      </ArticleSection>

      <ArticleSection id="languages" title="name and response languages">
        <p>
          The profile name and selected response languages condition the local
          model. Add only languages you actually want Cotabby to continue in;
          multiple languages can make the desired response less obvious when the
          current sentence provides little context.
        </p>
        <HelpCallout title="Custom writing rules are not public in this release">
          The shipped interface documents name and language controls. Do not rely
          on unreleased or hidden rule editors when configuring the public build.
        </HelpCallout>
      </ArticleSection>

      <ArticleSection id="typos" title="control typo behavior">
        <p>
          Cotabby&apos;s spelling pipeline is local and progressively disclosed in
          Settings → Writing:
        </p>
        <CheckList>
          <CheckItem><strong className="text-ink">Hide Suggestions on Typo</strong> pauses normal continuation while the current word appears misspelled.</CheckItem>
          <CheckItem><strong className="text-ink">Offer Corrections on Typo</strong> shows a green replacement that uses your accept key.</CheckItem>
          <CheckItem><strong className="text-ink">Automatically Fix Typos</strong> can replace a misspelled word after Space without a separate accept.</CheckItem>
          <CheckItem><strong className="text-ink">Spelling Dictionaries</strong> determine which local frequency lists rank candidates.</CheckItem>
        </CheckList>
        <p>
          Automatic correction is opt-in because it changes host-app text without
          a confirmation keystroke.
        </p>
      </ArticleSection>

      <ArticleSection id="context" title="choose context sources">
        <dl className="divide-y-2 divide-line-soft border-y-2 border-line">
          <div className="py-5"><dt className="font-bold text-ink">Active field</dt><dd className="mt-2">The nearby editable text is the core prefix for every suggestion.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">App context</dt><dd className="mt-2">Optionally tells the model which app and window you are typing in.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">Clipboard context</dt><dd className="mt-2">Optionally lets a suggestion reference the most recently copied content.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">Visual context</dt><dd className="mt-2">When Screen Recording is granted, local OCR extracts a bounded nearby excerpt.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">Extended context</dt><dd className="mt-2">A local glossary, jargon list, or short reference supplied with each request.</dd></div>
        </dl>
        <p>
          Disable any optional source you do not want used. The{" "}
          <TextLink href="/help/permissions">permissions guide</TextLink> explains
          the OS-level access behind visual context.
        </p>
      </ArticleSection>

      <ArticleSection id="fast-mode" title="use Fast Mode for responsiveness">
        <p>
          Fast Mode skips screenshot and OCR context. It is forced on when Screen
          Recording is unavailable and can also be enabled intentionally when
          lower latency matters more than nearby visual context.
        </p>
        <p>
          If suggestions are slow, test Fast Mode before changing multiple model
          and timing settings. That isolates visual-context cost cleanly.
        </p>
      </ArticleSection>

      <ArticleSection id="multiline" title="allow or prevent multiple lines">
        <p>
          Allow Multi-line Suggestions lets a continuation span line breaks.
          Leave it off for chat boxes, compact forms, and applications where Enter
          submits content; turn it on for longer writing fields where paragraph
          continuation is useful.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
