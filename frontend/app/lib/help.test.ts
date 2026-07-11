// Run with: npm test  (Node's built-in test runner, native TS type-stripping)
import { test } from "node:test";
import assert from "node:assert/strict";

import { HELP_ARTICLES, HELP_CATEGORIES, getHelpArticle } from "./help.ts";
import { RELEASE_GATES, SHIPPED_ENGINES, SHIPPED_MODELS, SHIPPED_RELEASE } from "./product-facts.ts";

test("help registry uses unique canonical paths", () => {
  const paths = HELP_ARTICLES.map((article) => article.path);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.every((path) => path.startsWith("/help/")));
});
test("help articles have complete metadata", () => {
  for (const article of HELP_ARTICLES) {
    assert.ok(article.title.length >= 20 && article.title.length <= 70, article.title);
    assert.ok(article.description.length >= 100 && article.description.length <= 170, article.path);
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(article.updatedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(HELP_CATEGORIES.includes(article.category));
  }
});

test("every related help path resolves", () => {
  for (const article of HELP_ARTICLES) {
    for (const relatedPath of article.related) {
      assert.notEqual(relatedPath, article.path);
      assert.equal(getHelpArticle(relatedPath).path, relatedPath);
    }
  }
});

test("public facts are pinned to a released build", () => {
  assert.match(SHIPPED_RELEASE.version, /^v\d+\.\d+\.\d+-beta$/);
  assert.deepEqual(SHIPPED_ENGINES, ["Apple Intelligence", "Open Source GGUF"]);
  assert.equal(SHIPPED_MODELS.length, 4);
});

test("unreleased privacy-changing capabilities remain gated", () => {
  assert.equal(RELEASE_GATES.openAICompatibleEndpoints, false);
  assert.ok(Object.values(RELEASE_GATES).every((released) => released === false));
});
