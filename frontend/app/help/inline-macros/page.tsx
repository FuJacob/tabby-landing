import type { Metadata } from "next";
import { ArticleSection, KeyTakeaway, TextLink } from "@/app/components/content/seo-article";
import { HelpArticlePage, HelpCallout, HelpDemo, HelpToc } from "@/app/components/content/help-article";
import { getHelpArticle } from "@/app/lib/help";
import { pageMeta } from "@/app/lib/metadata";

const ARTICLE = getHelpArticle("/help/inline-macros");

const MACRO_GROUPS = [
  { title: "Arithmetic", examples: [["/5+5=", "10"], ["/2^10=", "1024"], ["/(3+4)*5=", "35"], ["/100*15%=", "15"]] },
  { title: "Units", examples: [["/10km->mi", "Miles equivalent"], ["/100f->c", "Celsius equivalent"], ["/5ft->m", "Meters equivalent"], ["/2lb->kg", "Kilograms equivalent"]] },
  { title: "Currency", examples: [["/100usd->eur", "Approximate EUR"], ["/50gbp->jpy", "Approximate JPY"], ["/$25 to cad", "Approximate CAD"]] },
  { title: "Date and time", examples: [["/today", "Localized date"], ["/next-fri", "Next Friday"], ["/+3d", "Three days from now"], ["/today(iso)", "ISO date"], ["/now(24h)", "24-hour time"]] },
  { title: "Random generators", examples: [["/random(1,6)", "Number from 1 to 6"], ["/d20", "D20 roll"], ["/coin", "Heads or tails"], ["/uuid", "New UUID"]] },
] as const;

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function InlineMacrosPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpDemo
        name="macros-feature"
        label="Cotabby resolving an inline slash macro"
        caption="Slash macros preview deterministic local results before insertion."
      />
      <HelpToc items={[
        { href: "#use", label: "Use a macro" },
        { href: "#reference", label: "Macro reference" },
        { href: "#currency", label: "Currency limitation" },
        { href: "#troubleshoot", label: "Troubleshoot macros" },
      ]} />

      <ArticleSection id="use" title="type slash, query, accept">
        <KeyTakeaway>
          Enable Inline Macros, type <code>/</code> followed by a supported query,
          then press the accept-word shortcut to insert the computed result.
        </KeyTakeaway>
        <p>
          Macro evaluation is deterministic and local. It does not ask the AI
          model to calculate, convert, or generate the value.
        </p>
      </ArticleSection>

      <ArticleSection id="reference" title="complete macro families">
        <div className="space-y-7">
          {MACRO_GROUPS.map((group) => (
            <section key={group.title}>
              <h3 className="text-lg font-bold text-ink sm:text-xl">{group.title}</h3>
              <div className="mt-3 overflow-x-auto border-y-2 border-line-soft">
                <table className="w-full min-w-[30rem] text-left text-sm sm:text-base">
                  <tbody className="divide-y divide-line-soft">
                    {group.examples.map(([input, result]) => (
                      <tr key={input}><th className="w-1/2 px-4 py-3 font-mono font-bold text-ink">{input}</th><td className="px-4 py-3">{result}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </ArticleSection>

      <ArticleSection id="currency" title="currency rates are approximate">
        <HelpCallout title="Do not use Cotabby for financial settlement" tone="warning">
          Currency macros use an offline bundled approximate rate table. They are
          convenient for rough writing-time conversions, not live quotes,
          accounting, trading, invoicing, or payment decisions.
        </HelpCallout>
        <p>
          Unit conversions use Apple Foundation Measurement locally. Date and time
          output follows the Mac&apos;s locale unless a format such as <code>(iso)</code>
          {" "}or <code>(24h)</code> is requested.
        </p>
      </ArticleSection>

      <ArticleSection id="troubleshoot" title="if a macro does not resolve">
        <p>
          Confirm Inline Macros is enabled in Settings → General, type the slash at
          the beginning of the query, and test a known expression such as{" "}
          <code>/5+5=</code> in Notes. Unsupported or malformed queries remain
          ordinary text rather than inserting a guessed answer.
        </p>
        <p>
          Check <TextLink href="/help/shortcuts">your accept-word shortcut</TextLink>
          {" "}if the preview appears but cannot be inserted.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
