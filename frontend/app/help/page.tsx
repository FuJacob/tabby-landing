import type { Metadata } from "next";
import Link from "next/link";
import { ContentPageShell } from "@/app/components/layout/content-page-shell";
import { JsonLd } from "@/app/components/layout/structured-data";
import { TabbyButton } from "@/app/components/ui/tabby-button";
import { pageMeta } from "@/app/lib/metadata";
import { HELP_ARTICLES, HELP_CATEGORIES, HELP_RELEASE_LABEL } from "@/app/lib/help";
import { SITE_URL } from "@/app/lib/site";

const PATH = "/help";
const TITLE = "Cotabby Help - Setup, Models, Shortcuts, and Troubleshooting";
const DESCRIPTION =
  "Get Cotabby running, choose a local AI model, configure shortcuts and context, solve autocomplete problems, and learn every shipped feature.";
const DATE = "2026-07-10";

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function HelpHubPage() {
  return (
    <ContentPageShell
      eyebrow="Cotabby help"
      title="answers for setup, settings, and the occasional weird text field"
      description={`Documentation for ${HELP_RELEASE_LABEL}, built from the behavior in the public Cotabby release.`}
      updatedAt="July 10, 2026"
      updatedAtIso={DATE}
      readingTime="Documentation hub"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          hasPart: HELP_ARTICLES.map((article) => ({
            "@type": "Article",
            name: article.title,
            url: `${SITE_URL}${article.path}`,
          })),
        }}
      />

      <section className="border-b-2 border-line-soft pb-10 sm:pb-14">
        <p className="max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
          Start with installation, jump straight to a symptom, or explore one
          setting at a time. Every article states which public release it covers.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <TabbyButton href="/help/getting-started" variant="blue" size="sm">
            Get started
          </TabbyButton>
          <TabbyButton href="/help/troubleshooting" variant="secondary" size="sm">
            Troubleshoot a problem
          </TabbyButton>
        </div>
      </section>

      {HELP_CATEGORIES.map((category) => (
        <section key={category} className="border-b-2 border-line-soft py-10 last:border-b-0 sm:py-14">
          <h2 className="tabby-display text-[2.1rem] leading-none text-ink sm:text-[3rem]">
            {category.toLowerCase()}
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {HELP_ARTICLES.filter((article) => article.category === category).map((article) => (
              <Link
                key={article.path}
                href={article.path}
                className="group border-2 border-line bg-surface-2 p-6 transition-transform hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-bold leading-snug text-ink group-hover:underline sm:text-xl">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {article.summary}
                </p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-subtle">
                  {article.readingTime}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </ContentPageShell>
  );
}
