import assert from "node:assert/strict";
import test from "node:test";
import html from "next/dist/compiled/node-html-parser/index.js";

// With Next running: BASE_URL=http://localhost:3000 node --test tests/presentation-viewer.test.mjs
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";

const cases = [
  { route: "/about/pickplace", project: "pickplace", slide: 17, title: /Huber 회귀/ },
  { route: "/about/pickplace/en", project: "pickplace", slide: 17, title: /Huber regression/ },
  { route: "/about/drdm", project: "drdm", slide: 10, title: /혈당 기록/ },
];

// Request only the header from servers that support byte ranges.
async function assetHeader(path, mimeType) {
  const response = await fetch(new URL(path, baseURL), { headers: { Range: "bytes=0-11" } });
  assert.ok(response.ok, `${path} returned HTTP ${response.status}`);
  assert.equal(response.headers.get("content-type")?.split(";")[0], mimeType, path);
  return Buffer.from(await response.arrayBuffer()).subarray(0, 12).toString("ascii");
}

for (const { route, project, slide, title } of cases) {
  test(`${route} serves its own presentation and slide list`, async () => {
    const response = await fetch(new URL(route, baseURL));
    assert.equal(response.status, 200, route);
    const viewer = html.parse(await response.text()).querySelector("#presentation");
    assert.ok(viewer, `Missing presentation viewer on ${route}`);

    const pdf = viewer.querySelector('a[href*=".pdf"]')?.getAttribute("href");
    const image = viewer.querySelector("img")?.getAttribute("src");
    assert.equal(pdf, `/pdf/${project}/presentation.pdf#page=1`);
    assert.equal(image, `/images/${project}/presentation/slide-01.webp`);

    const options = viewer.querySelectorAll("select option");
    assert.equal(options.length, 25);
    assert.deepEqual(
      options.map(option => option.getAttribute("value")),
      Array.from({ length: 25 }, (_, index) => String(index + 1)),
    );
    assert.ok(options[0].hasAttribute("selected"), "The cover should be selected initially");
    assert.match(options[slide - 1].textContent, title);

    const [pdfHeader, webpHeader] = await Promise.all([
      assetHeader(pdf, "application/pdf"),
      assetHeader(image, "image/webp"),
    ]);
    assert.ok(pdfHeader.startsWith("%PDF-"), pdf);
    assert.equal(webpHeader.slice(0, 4), "RIFF", image);
    assert.equal(webpHeader.slice(8, 12), "WEBP", image);
  });
}
