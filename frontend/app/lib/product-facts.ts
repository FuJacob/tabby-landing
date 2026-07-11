/**
 * Public product facts for the currently shipped Cotabby release.
 *
 * Marketing and help copy should import these values instead of restating
 * version-sensitive requirements, shortcuts, or model sizes. The application
 * repository's `main` branch can contain unreleased work, so this file follows
 * the latest public release rather than unreleased source.
 */
export const SHIPPED_RELEASE = {
  version: "v0.6.0-beta",
  verifiedAt: "2026-07-10",
  minimumMacOS: "macOS 14 Sonoma",
  appleIntelligenceMacOS: "macOS 26 or later",
  appleSiliconRecommendation: "Apple Silicon is strongly recommended",
} as const;
export const SHIPPED_SHORTCUTS = {
  acceptNextWord: "Tab",
  acceptEntireSuggestion: "Backtick",
  dismiss: "Esc",
} as const;

export const SHIPPED_MODELS = [
  {
    name: "tabby-2-nano",
    approximateSize: "0.8 GB",
    guidance: "Fastest option for older or lower-memory Macs",
  },
  {
    name: "tabby-2-mini",
    approximateSize: "1.4 GB",
    guidance: "Balanced everyday starting point",
  },
  {
    name: "tabby-2-base",
    approximateSize: "4.5 GB",
    guidance: "Larger local model with higher memory use",
  },
  {
    name: "tabby-2-pro",
    approximateSize: "5.0 GB",
    guidance: "Largest curated model and the heaviest local option",
  },
] as const;

export const SHIPPED_ENGINES = ["Apple Intelligence", "Open Source GGUF"] as const;

/**
 * Release gates prevent help pages from accidentally publishing capabilities
 * that exist on the app's development branch but are not in the public build.
 * Flip a gate only in the same release change that updates privacy, security,
 * FAQ, comparison, and network-activity copy.
 */
export const RELEASE_GATES = {
  openAICompatibleEndpoints: false,
  temporaryPauseControls: false,
  hiddenMenuBarMode: false,
  resetAllSettings: false,
  suggestionFadeControls: false,
} as const;
