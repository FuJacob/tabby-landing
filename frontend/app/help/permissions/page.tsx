import type { Metadata } from "next";
import { ArticleSection, CheckItem, CheckList, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/permissions");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function PermissionsPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpToc items={[
        { href: "#overview", label: "Permission overview" },
        { href: "#grant", label: "Grant access" },
        { href: "#screen-recording", label: "Optional Screen Recording" },
        { href: "#stale", label: "Fix a stale grant" },
        { href: "#revoke", label: "Revoke access" },
      ]} />

      <ArticleSection id="overview" title="what each permission does">
        <KeyTakeaway>
          Accessibility and Input Monitoring are required for autocomplete.
          Screen Recording is optional; without it, Cotabby uses Fast Mode and
          the text available from the active field.
        </KeyTakeaway>
        <dl className="divide-y-2 divide-line-soft border-y-2 border-line">
          <div className="py-5"><dt className="font-bold text-ink">Accessibility — required</dt><dd className="mt-2">Reads the focused editable field and caret geometry, positions ghost text, and inserts text you explicitly accept.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">Input Monitoring — required</dt><dd className="mt-2">Detects typing activity and acceptance keys while another app is active.</dd></div>
          <div className="py-5"><dt className="font-bold text-ink">Screen Recording — optional</dt><dd className="mt-2">Captures the focused window for local OCR context. Cotabby does not record video or save a screenshot history.</dd></div>
        </dl>
      </ArticleSection>

      <ArticleSection id="grant" title="grant access from Cotabby">
        <ol className="space-y-4">
          <li><strong className="text-ink">1.</strong> Open Cotabby Settings → Permissions.</li>
          <li><strong className="text-ink">2.</strong> Choose Grant Access beside a missing permission.</li>
          <li><strong className="text-ink">3.</strong> Enable Cotabby in the macOS Privacy &amp; Security pane that opens.</li>
          <li><strong className="text-ink">4.</strong> Accept Quit &amp; Reopen when macOS requires it, or relaunch Cotabby manually.</li>
          <li><strong className="text-ink">5.</strong> Return to Settings and confirm the row says Granted.</li>
        </ol>
        <p>
          The application in the permission list should be the copy of Cotabby
          in Applications, not an older copy left in Downloads.
        </p>
      </ArticleSection>

      <ArticleSection id="screen-recording" title="use Screen Recording only if wanted">
        <p>
          With Screen Recording, Cotabby can extract nearby visible text using
          Apple&apos;s on-device OCR and use a bounded excerpt as suggestion context.
          The screenshot and extracted text stay local in the shipped release.
        </p>
        <p>
          Without this permission, autocomplete still works. Fast Mode remains
          active and suggestions rely on the editable field plus any other enabled
          local context source.
        </p>
        <HelpCallout title="Password fields remain excluded">
          Granting Accessibility or Screen Recording does not make Cotabby
          autocomplete inside password and other secure fields.
        </HelpCallout>
      </ArticleSection>

      <ArticleSection id="stale" title="fix a permission that stays missing">
        <CheckList>
          <CheckItem>Quit Cotabby completely.</CheckItem>
          <CheckItem>Open System Settings → Privacy &amp; Security → the affected permission.</CheckItem>
          <CheckItem>Remove the old Cotabby entry, then add the copy in Applications again.</CheckItem>
          <CheckItem>Launch Cotabby and confirm Settings now reports Granted.</CheckItem>
          <CheckItem>If multiple app copies exist, delete or rename the stale copy before retrying.</CheckItem>
        </CheckList>
      </ArticleSection>

      <ArticleSection id="revoke" title="revoke access at any time">
        <p>
          Disable Cotabby in the corresponding Privacy &amp; Security pane. Removing
          Accessibility or Input Monitoring stops the core autocomplete pipeline;
          removing Screen Recording only removes visual context.
        </p>
        <p>
          For the deeper data flow, storage, and network model, read{" "}
          <TextLink href="/security">Cotabby security</TextLink> and the{" "}
          <TextLink href="/privacy">privacy policy</TextLink>.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
