import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleJsonLd } from "@/app/components/content/seo-article";
import { ContentPageShell } from "@/app/components/layout/content-page-shell";
import { DemoVideo } from "@/app/components/ui/demo-video";
import { TabbyPanel } from "@/app/components/ui/tabby-panel";
import { HELP_RELEASE_LABEL, formatHelpDate, getHelpArticle, type HelpArticle } from "@/app/lib/help";

export function HelpArticlePage({
  article,
  children,
}: {
  article: HelpArticle;
  children: ReactNode;
}) {
  return (
    <ContentPageShell
      eyebrow={`Help · ${article.category}`}
      title={article.heading}
      description={article.description}
      updatedAt={formatHelpDate(article.updatedAt)}
      updatedAtIso={article.updatedAt}
      readingTime={article.readingTime}
    >
      <ArticleJsonLd
        path={article.path}
        headline={article.title}
        description={article.description}
        datePublished={article.publishedAt}
        dateModified={article.updatedAt}
        breadcrumbParent={{ name: "Cotabby Help", path: "/help" }}
      />
      <nav aria-label="Breadcrumbs" className="mb-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-subtle">
        <Link href="/" className="tabby-link">Cotabby</Link>
        <span aria-hidden="true">/</span>
        <Link href="/help" className="tabby-link">Help</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-ink">{article.title}</span>
      </nav>
      <VersionNote />
      {children}
      <RelatedHelpLinks article={article} />
    </ContentPageShell>
  );
}

export function VersionNote() {
  return (
    <aside className="mb-10 flex flex-col gap-2 border-y-2 border-line-soft bg-surface-3 px-5 py-4 text-sm leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>
        <strong className="text-ink">Applies to {HELP_RELEASE_LABEL}.</strong>{" "}
        Help content follows the latest public release, not unreleased development code.
      </p>
      <Link href="/release-notes" className="tabby-link shrink-0 font-bold text-ink">
        Release notes
      </Link>
    </aside>
  );
}

export function HelpToc({ items }: { items: readonly { href: `#${string}`; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="mb-10 border-l-4 border-line bg-surface px-5 py-5 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-subtle">On this page</p>
      <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="tabby-link font-semibold text-ink">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function HelpCallout({
  title,
  children,
  tone = "neutral",
}: {
  title: string;
  children: ReactNode;
  tone?: "neutral" | "warning";
}) {
  return (
    <aside className={`px-5 py-4 sm:px-6 ${tone === "warning" ? "border-l-4 border-accent bg-surface-3" : "border-l-4 border-accent-deep bg-surface-3"}`}>
      <p className="font-bold text-ink">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{children}</div>
    </aside>
  );
}

export function HelpDemo({
  name,
  label,
  caption,
}: {
  name: string;
  label: string;
  caption: string;
}) {
  return (
    <figure className="mb-10">
      <TabbyPanel size="lg" tone="bg-surface-3" className="overflow-hidden p-2 sm:p-3">
        <div className="aspect-[500/182] overflow-hidden rounded-[0.95rem] border-2 border-line bg-surface">
          <DemoVideo name={name} label={label} className="h-full w-full object-cover" />
        </div>
      </TabbyPanel>
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-subtle">
        {caption}
      </figcaption>
    </figure>
  );
}

function RelatedHelpLinks({ article }: { article: HelpArticle }) {
  return (
    <section className="border-t-2 border-line-soft py-10 sm:py-14">
      <h2 className="tabby-display text-[2rem] leading-none text-ink sm:text-[2.55rem]">
        related help
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {article.related.map((path) => {
          const related = getHelpArticle(path);
          return (
            <Link
              key={path}
              href={path}
              className="group border-2 border-line bg-surface-2 p-5 transition-transform hover:-translate-y-0.5"
            >
              <p className="font-bold leading-snug text-ink group-hover:underline">
                {related.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{related.summary}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
