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
import { SHIPPED_MODELS } from "@/app/lib/product-facts";

const ARTICLE = getHelpArticle("/help/engines-and-models");

export const dynamic = "force-static";
export const metadata: Metadata = pageMeta({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: ARTICLE.path,
  publishedTime: ARTICLE.publishedAt,
  modifiedTime: ARTICLE.updatedAt,
});

export default function EnginesAndModelsPage() {
  return (
    <HelpArticlePage article={ARTICLE}>
      <HelpDemo
        name="settings"
        label="Cotabby settings showing engine and model controls"
        caption="Engine and model choices live in Cotabby Settings and remain local to the Mac."
      />
      <HelpToc items={[
        { href: "#choose-engine", label: "Choose an engine" },
        { href: "#curated-models", label: "Curated models" },
        { href: "#custom-gguf", label: "Use another GGUF" },
        { href: "#lm-studio", label: "Use LM Studio models" },
        { href: "#power", label: "Switch by power source" },
        { href: "#privacy", label: "Offline and network behavior" },
      ]} />

      <ArticleSection id="choose-engine" title="Apple Intelligence or Open Source?">
        <KeyTakeaway>
          Start with Apple Intelligence on a supported macOS 26+ Mac when you
          want the smallest setup. Choose Open Source for macOS 14+, selectable
          GGUF models, and direct speed-versus-memory control.
        </KeyTakeaway>
        <div className="overflow-x-auto border-y-2 border-line">
          <table className="w-full min-w-[42rem] text-left text-sm sm:text-base">
            <thead className="bg-surface-3 text-ink"><tr><th className="px-4 py-4">Consideration</th><th className="px-4 py-4">Apple Intelligence</th><th className="px-4 py-4">Open Source</th></tr></thead>
            <tbody className="divide-y divide-line-soft">
              <tr><th className="px-4 py-4 text-ink">Requirements</th><td className="px-4 py-4">Supported Mac, macOS 26+</td><td className="px-4 py-4">macOS 14+, Apple Silicon recommended</td></tr>
              <tr><th className="px-4 py-4 text-ink">Download</th><td className="px-4 py-4">No separate model file</td><td className="px-4 py-4">A local GGUF file</td></tr>
              <tr><th className="px-4 py-4 text-ink">Model choice</th><td className="px-4 py-4">Managed by Apple</td><td className="px-4 py-4">Curated or user-selected</td></tr>
              <tr><th className="px-4 py-4 text-ink">Offline</th><td className="px-4 py-4">Yes when available</td><td className="px-4 py-4">Yes after download</td></tr>
            </tbody>
          </table>
        </div>
      </ArticleSection>

      <ArticleSection id="curated-models" title="curated local models">
        <div className="overflow-x-auto border-y-2 border-line">
          <table className="w-full min-w-[42rem] text-left text-sm sm:text-base">
            <thead className="bg-surface-3 text-ink"><tr><th className="px-4 py-4">Model</th><th className="px-4 py-4">Approximate size</th><th className="px-4 py-4">Starting guidance</th></tr></thead>
            <tbody className="divide-y divide-line-soft">
              {SHIPPED_MODELS.map((model) => (
                <tr key={model.name}><th className="px-4 py-4 font-bold text-ink">{model.name}</th><td className="px-4 py-4">{model.approximateSize}</td><td className="px-4 py-4">{model.guidance}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A larger file is not automatically better autocomplete. If it cannot
          keep up with normal typing, a smaller model produces the more useful
          experience even when its individual completions are less ambitious.
        </p>
      </ArticleSection>

      <ArticleSection id="custom-gguf" title="bring another GGUF model">
        <CheckList>
          <CheckItem>Open Settings → Engine &amp; Model.</CheckItem>
          <CheckItem>Use the built-in Hugging Face browser or open Cotabby&apos;s models folder.</CheckItem>
          <CheckItem>Download or copy a compatible <code>.gguf</code> file into that folder.</CheckItem>
          <CheckItem>Choose Refresh, then select the discovered model.</CheckItem>
        </CheckList>
        <HelpCallout title="Compatibility is not a quality guarantee">
          Cotabby can discover other GGUF files, but arbitrary chat-tuned or very
          large models may not behave well as low-latency text continuers. Keep a
          curated model installed as a recovery option.
        </HelpCallout>
      </ArticleSection>

      <ArticleSection id="lm-studio" title="reuse LM Studio models">
        <p>
          Enable “Also Use LM Studio Models” in Engine &amp; Model to include GGUF
          files already stored in the local LM Studio library. Cotabby reads the
          files locally; it does not require LM Studio to generate each suggestion.
        </p>
        <p>
          If LM Studio moves or removes a file, refresh Cotabby&apos;s model list and
          select an available model again.
        </p>
      </ArticleSection>

      <ArticleSection id="power" title="switch by power source">
        <p>
          Cotabby can select a different engine or local model on battery and
          while plugged in. A smaller battery model can reduce memory and energy
          use while a larger plugged-in model prioritizes completion quality.
        </p>
        <p>
          Configure both profiles before enabling the switch so moving between
          power states never lands on a missing model.
        </p>
      </ArticleSection>

      <ArticleSection id="privacy" title="offline and network behavior">
        <p>
          In the public release documented here, generation uses Apple
          Intelligence or an in-process local GGUF model. Network access is used
          for update checks, Hugging Face search, and model downloads—not for the
          text-generation request itself.
        </p>
        <p>
          Read the full <TextLink href="/security">security and data-flow model</TextLink>
          {" "}or troubleshoot a <TextLink href="/help/troubleshooting">model that will not load</TextLink>.
        </p>
      </ArticleSection>
    </HelpArticlePage>
  );
}
