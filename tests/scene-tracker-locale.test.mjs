import assert from "node:assert/strict";
import test from "node:test";

// With Next running: BASE_URL=http://localhost:3000 node --test tests/scene-tracker-locale.test.mjs
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";

const families = [
  "/about/scene-tracker",
  "/about/scene-tracker/privacy-policy",
  "/about/scene-tracker/account-deletion",
  "/about/scene-tracker/updates",
];

// [description, request headers, expected locale subpath or null for the Korean base page]
const cases = [
  ["Korean browser", { "accept-language": "ko-KR,ko;q=0.9,en;q=0.8" }, null],
  ["Japanese browser", { "accept-language": "ja-JP,ja;q=0.9" }, "ja"],
  ["Taiwan Chinese", { "accept-language": "zh-TW" }, "zh-tw"],
  ["Hong Kong Chinese", { "accept-language": "zh-HK,en;q=0.5" }, "zh-tw"],
  ["Macau Chinese", { "accept-language": "zh-MO" }, "zh-tw"],
  ["Traditional script tag", { "accept-language": "zh-Hant" }, "zh-tw"],
  ["Mainland Chinese", { "accept-language": "zh-CN,zh;q=0.9" }, "zh-cn"],
  ["Bare Chinese", { "accept-language": "zh" }, "zh-cn"],
  ["Simplified script tag in Hong Kong", { "accept-language": "zh-Hans-HK" }, "zh-cn"],
  ["English browser", { "accept-language": "en-US,en;q=0.9" }, "en"],
  ["Unsupported only", { "accept-language": "fr-FR,de;q=0.8" }, "en"],
  ["Unsupported first, Korean lower", { "accept-language": "fr,ko;q=0.5" }, null],
  ["q-weights beat order", { "accept-language": "en;q=0.4,ja;q=0.8" }, "ja"],
  ["q=0 excludes a language", { "accept-language": "ko;q=0,ja;q=0.1" }, "ja"],
  ["Cookie wins over header", { "accept-language": "ja", cookie: "st_locale=zh-tw" }, "zh-tw"],
  ["Korean cookie sticks", { "accept-language": "en-US", cookie: "st_locale=ko" }, null],
  ["Invalid cookie is ignored", { "accept-language": "ja", cookie: "st_locale=fr" }, "ja"],
  ["No Accept-Language (Node fetch sends *)", {}, null],
  ["Wildcard only", { "accept-language": "*" }, null],
  ["Wildcard before Japanese", { "accept-language": "*, ja;q=0.5" }, "ja"],
  ["Crawler", { "accept-language": "en", "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }, null],
];

for (const family of families) {
  for (const [name, headers, locale] of cases) {
    test(`${family}: ${name}`, async () => {
      const response = await fetch(new URL(family, baseURL), { headers, redirect: "manual" });
      if (locale === null) {
        assert.equal(response.status, 200);
        return;
      }
      assert.equal(response.status, 307);
      assert.equal(new URL(response.headers.get("location"), baseURL).pathname, `${family}/${locale}`);
    });
  }

  for (const locale of ["en", "ja", "zh-cn", "zh-tw"]) {
    test(`${family}/${locale} never redirects`, async () => {
      const response = await fetch(new URL(`${family}/${locale}`, baseURL), {
        headers: { "accept-language": "ko", cookie: "st_locale=ko" },
        redirect: "manual",
      });
      assert.equal(response.status, 200);
      const page = await response.text();
      for (const hrefLang of ["ko", "en", "ja", "zh-Hans", "zh-Hant", "x-default"]) {
        assert.match(page, new RegExp(`hreflang="${hrefLang}"`, "i"), `${family}/${locale} hreflang ${hrefLang}`);
      }
    });
  }
}

for (const locale of ["ja", "zh-cn", "zh-tw"]) {
  test(`/about/scene-tracker/${locale} links to the release notes in its own language`, async () => {
    const response = await fetch(new URL(`/about/scene-tracker/${locale}`, baseURL), { redirect: "manual" });
    assert.equal(response.status, 200);
    const page = await response.text();
    assert.match(page, new RegExp(`href="/about/scene-tracker/updates/${locale}"`));
    assert.doesNotMatch(page, /href="\/about\/scene-tracker\/updates\/en"/);
  });
}

test("release notes switcher links every language version", async () => {
  const response = await fetch(new URL("/about/scene-tracker/updates/ja", baseURL), { redirect: "manual" });
  const page = await response.text();
  for (const path of ["", "/en", "/ja", "/zh-cn", "/zh-tw"]) {
    assert.match(page, new RegExp(`href="/about/scene-tracker/updates${path}"`), `switcher link ${path || "(ko)"}`);
  }
  assert.match(page, /<link rel="canonical" href="https:\/\/etfactory.dev\/about\/scene-tracker\/updates\/ja"/);
});

test("a language chosen on another page carries to the release notes", async () => {
  const response = await fetch(new URL("/about/scene-tracker/updates", baseURL), {
    headers: { "accept-language": "ko-KR", cookie: "st_locale=zh-cn" },
    redirect: "manual",
  });
  assert.equal(response.status, 307);
  assert.equal(new URL(response.headers.get("location"), baseURL).pathname, "/about/scene-tracker/updates/zh-cn");
});
