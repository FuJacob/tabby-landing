import type { Metadata } from "next";
import { ArticleSection, CheckItem, CheckList, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpDemo, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/emoji");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function EmojiPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpDemo
        name="emoji-feature"
        label="Cotabby inline emoji search in a Mac text field"
        caption="A colon query narrows the inline emoji list without opening the system picker."
      />
      <HelpToc items={[
        { href: "#use", label: "Search and insert" },
        { href: "#ranking", label: "Ranking and history" },
        { href: "#variants", label: "Skin tone and people style" },
        { href: "#troubleshoot", label: "If the picker does not appear" },
      ]} />

      <ArticleSection id="use" title="type a colon search">
        <KeyTakeaway>
          Type a colon followed by a name such as <code>:smile</code> or{" "}
          <code>:rocket</code>. Use the inline results and press your accept-word
          shortcut to insert the selected emoji.
        </KeyTakeaway>
        <ol className="space-y-4">
          <li><strong className="text-ink">1.</strong> Enable Inline Emoji Picker in Settings → Emoji.</li>
          <li><strong className="text-ink">2.</strong> Type <code>:</code> and a few letters in a supported field.</li>
          <li><strong className="text-ink">3.</strong> Continue typing to narrow the result.</li>
          <li><strong className="text-ink">4.</strong> Press the configured accept-word key to insert it.</li>
        </ol>
        <p>
          Emoji search is a deterministic inline feature; it does not require the
          language model to invent an emoji response.
        </p>
      </ArticleSection>

      <ArticleSection id="ranking" title="recent choices rank higher">
        <p>
          Cotabby remembers recent and frequently selected emoji locally so the
          results you actually use can move upward. Choose Clear History in
          Settings → Emoji to return ranking to its baseline.
        </p>
      </ArticleSection>

      <ArticleSection id="variants" title="choose preferred variants">
        <CheckList>
          <CheckItem>Select a preferred skin tone. When supported, that tone appears before the default variant.</CheckItem>
          <CheckItem>Select person, man, or woman style for people emoji that provide those variants.</CheckItem>
          <CheckItem>The preference changes ordering; unsupported emoji remain unchanged.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="troubleshoot" title="if no picker appears">
        <CheckList>
          <CheckItem>Confirm Inline Emoji Picker is enabled.</CheckItem>
          <CheckItem>Test <code>:smile</code> in Notes to rule out an app-specific field.</CheckItem>
          <CheckItem>Confirm the app is not disabled and the field is not secure.</CheckItem>
          <CheckItem>Check whether the accept-word key conflicts with the host app.</CheckItem>
        </CheckList>
        <p>
          See the broader <TextLink href="/help/troubleshooting">troubleshooting guide</TextLink>
          {" "}if autocomplete and emoji search are both unavailable.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
