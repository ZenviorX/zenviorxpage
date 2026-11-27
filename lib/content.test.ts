import assert from "node:assert/strict";
import test from "node:test";
import { parseMarkdown, sanitizeHref } from "./markdown";
import { getAllPosts, parseFrontmatter, parsePostDate } from "./posts";

test("parseFrontmatter handles BOM, trailing spaces, and EOF without trailing newline", () => {
  const draftAtEof = "\uFEFF---  \ntitle: Draft\ndraft: true\n---";
  const parsed = parseFrontmatter(draftAtEof);
  assert.equal(parsed.meta.title, "Draft");
  assert.equal(parsed.meta.draft, true);
  assert.equal(parsed.body, "");

  const nonFrontmatter = "# Heading\n---\nBody";
  const plain = parseFrontmatter(nonFrontmatter);
  assert.deepEqual(plain.meta, {});
  assert.equal(plain.body, nonFrontmatter);
});

test("parsePostDate validates calendar dates in +08:00 and rejects invalid dates", () => {
  const valid = parsePostDate("2026-03-01");
  assert.ok(valid !== null);
  assert.equal(valid.toISOString(), "2026-02-28T16:00:00.000Z");

  assert.equal(parsePostDate("2026-02-30"), null);
  assert.equal(parsePostDate("2026-13-01"), null);
  assert.equal(parsePostDate("2026.11.26"), null);
  assert.equal(parsePostDate("2026-11-26 10:00"), null);
});

test("parseMarkdown supports special fence languages, balanced link parens, inline images, and safe URLs", () => {
  const md = [
    "## 标题 `code`",
    "",
    '```c++ title="demo.cpp"',
    "int main() { return 0; }",
    "```",
    "",
    "See [Wiki](https://en.wikipedia.org/wiki/Foo_(bar)) and **use `a**b` safely**.",
    "",
    "Inline ![icon](/icon/heart.svg) and [xss](javascript:alert(1)).",
  ].join("\n");

  const { blocks, headings } = parseMarkdown(md);
  assert.equal(headings.length, 1);
  assert.equal(headings[0].text, "标题 code");

  assert.equal(blocks[1].type, "code");
  if (blocks[1].type === "code") {
    assert.equal(blocks[1].language, "c++");
    assert.equal(blocks[1].code, "int main() { return 0; }");
  }

  assert.equal(blocks[2].type, "paragraph");
  if (blocks[2].type === "paragraph") {
    assert.equal(blocks[2].children[1].type, "link");
    if (blocks[2].children[1].type === "link") {
      assert.equal(blocks[2].children[1].href, "https://en.wikipedia.org/wiki/Foo_(bar)");
    }
    assert.equal(blocks[2].children[3].type, "strong");
  }

  assert.equal(blocks[3].type, "paragraph");
  if (blocks[3].type === "paragraph") {
    assert.equal(blocks[3].children[1].type, "image");
    assert.equal(blocks[3].children[2].type, "text");
    if (blocks[3].children[2].type === "text") {
      assert.equal(blocks[3].children[2].value, " and xss.");
    }
  }

  assert.equal(sanitizeHref("javascript:alert(1)"), null);
  assert.equal(sanitizeHref("//evil.example/x"), null);
  assert.equal(sanitizeHref("https://zenviorx.top/blog/"), "https://zenviorx.top/blog/");
  assert.equal(sanitizeHref("/walkway/"), "/walkway/");
});

test("repository posts parse cleanly with valid dates and non-empty titles", () => {
  const posts = getAllPosts();
  assert.ok(posts.length >= 1);
  for (const post of posts) {
    assert.ok(post.title.length > 0);
    assert.ok(parsePostDate(post.date) !== null, `Invalid date in ${post.slug}: ${post.date}`);
  }
});
