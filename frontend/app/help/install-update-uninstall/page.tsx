import type { Metadata } from "next";
import { ArticleSection, CheckItem, CheckList, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/install-update-uninstall");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function InstallUpdateUninstallPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpToc items={[
        { href: "#homebrew", label: "Install with Homebrew" },
        { href: "#dmg", label: "Install the DMG" },
        { href: "#update", label: "Update Cotabby" },
        { href: "#uninstall", label: "Uninstall the app" },
        { href: "#cleanup", label: "Remove local data" },
      ]} />

      <ArticleSection id="homebrew" title="install with Homebrew">
        <KeyTakeaway>
          Homebrew is the easiest installation to update or remove from the command line.
        </KeyTakeaway>
        <pre className="overflow-x-auto bg-ink px-5 py-4 text-sm text-white"><code>{`brew tap FuJacob/cotabby\nbrew install --cask cotabby`}</code></pre>
        <p>
          Launch Cotabby from Applications after installation and complete the
          permission walkthrough.
        </p>
      </ArticleSection>

      <ArticleSection id="dmg" title="install the disk image">
        <ol className="space-y-4">
          <li><strong className="text-ink">1.</strong> Download the latest Cotabby DMG from the website or GitHub Releases.</li>
          <li><strong className="text-ink">2.</strong> Open the disk image.</li>
          <li><strong className="text-ink">3.</strong> Drag Cotabby into Applications.</li>
          <li><strong className="text-ink">4.</strong> Eject the disk image and launch the Applications copy.</li>
        </ol>
        <HelpCallout title="Run one canonical app copy">
          Delete older copies from Downloads or mounted disk images. macOS privacy
          grants can appear stale when different Cotabby copies are launched.
        </HelpCallout>
      </ArticleSection>

      <ArticleSection id="update" title="update Cotabby">
        <p>
          Released builds use Sparkle for signed update checks. Open Settings →
          About → Check for Updates for a manual check.
        </p>
        <p>For a Homebrew-managed installation, you can also run:</p>
        <pre className="overflow-x-auto bg-ink px-5 py-4 text-sm text-white"><code>brew upgrade --cask cotabby</code></pre>
        <p>
          Read the <TextLink href="/release-notes">release notes</TextLink> before
          relying on a newly documented feature.
        </p>
      </ArticleSection>

      <ArticleSection id="uninstall" title="remove the application">
        <CheckList>
          <CheckItem>Quit Cotabby from the menu bar.</CheckItem>
          <CheckItem>Move Cotabby from Applications to Trash, or run <code>brew uninstall --cask cotabby</code>.</CheckItem>
          <CheckItem>Remove Cotabby from Accessibility, Input Monitoring, and Screen Recording in System Settings if you no longer want the grants listed.</CheckItem>
        </CheckList>
        <p>
          Removing the app does not automatically delete downloaded model files
          and local preferences.
        </p>
      </ArticleSection>

      <ArticleSection id="cleanup" title="remove downloaded models and settings">
        <p>
          To fully remove Cotabby&apos;s application data, delete:
        </p>
        <pre className="overflow-x-auto bg-ink px-5 py-4 text-sm text-white"><code>~/Library/Application Support/Cotabby</code></pre>
        <HelpCallout title="This deletes local model files" tone="warning">
          The Application Support folder can contain multi-gigabyte GGUF models.
          Deleting it is permanent; keep any custom model you want to reuse.
        </HelpCallout>
        <p>
          Reinstalling later creates fresh local state. Follow{" "}
          <TextLink href="/help/getting-started">Getting Started</TextLink> to grant
          permissions and select an engine again.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
