import assert from "node:assert/strict";
import test from "node:test";
import { parseHTML } from "linkedom";
import { servicePages, serviceRoute } from "../src/data/servicePages.ts";
import { videoMetadata } from "../src/data/videoMetadata.ts";
import { sourceVideoIds } from "../src/data/assetManifest.ts";
import { buildPages } from "../src/templates/pages.ts";
import { navbar, footer } from "../src/templates/ui.ts";
import { readBuildConfig, pagePrefix } from "../src/lib/build-config.ts";

test("service pages have accessible static content, matching schema and links beneath both hosting prefixes", () => {
  for (const base of ["https://fireballstudios.co.uk/", "https://example.test/studio/"]) {
    const pages = buildPages(readBuildConfig({ SITE_URL: base, NOINDEX: "false" }, false));
    for (const service of servicePages) {
      const route = serviceRoute(service);
      const page = pages.find((entry) => entry.route === route)!;
      assert.ok(page && !page.noIndex && !page.redirect);
      const prefix = pagePrefix(route);
      const { document } = parseHTML(navbar(prefix, route) + page.body + footer(prefix));
      assert.equal(document.querySelectorAll("h1").length, 1);
      assert.equal(document.querySelector("h1")?.textContent, service.name);
      assert.equal(document.querySelectorAll("#questions details").length, service.faqs.length);
      assert.equal(document.querySelectorAll("iframe, video").length, 0);
      assert.match(document.querySelector("#study")!.textContent!, /Recorded demonstration/);
      assert.match(document.querySelector("#digital-twins")!.textContent!, /information|data/);
      const schema = page.schemas!.find((entry) => entry["@type"] === "Service")!;
      assert.equal(schema.url, base + route);
      assert.equal(schema.name, service.name);
      const faq = page.schemas!.find((entry) => entry["@type"] === "FAQPage")!;
      assert.deepEqual(faq.mainEntity, service.faqs.map((entry) => ({ "@type": "Question", name: entry.question, acceptedAnswer: { "@type": "Answer", text: entry.answer } })));
      const breadcrumbs = page.schemas!.find((entry) => entry["@type"] === "BreadcrumbList")!;
      assert.equal((breadcrumbs.itemListElement as {item: string}[])[1].item, base + "industries/");
      assert.ok(document.querySelector('[data-service-menu] a[aria-current="page"]'));
      for (const anchor of document.querySelectorAll("a[href]")) {
        const target = new URL(anchor.getAttribute("href")!, base + route);
        if (target.origin !== new URL(base).origin) continue;
        assert.ok(target.href.startsWith(base));
        const destination = pages.find((entry) => entry.route === target.pathname.slice(new URL(base).pathname.length));
        assert.ok(destination, target.href);
        if (target.hash) assert.ok(parseHTML(destination.body).document.getElementById(target.hash.slice(1)), target.href);
      }
    }
  }
});

test("every emitted video has verified publication metadata, including the concept article", () => {
  assert.deepEqual(Object.keys(videoMetadata).sort(), Object.values(sourceVideoIds).sort());
  const pages = buildPages(readBuildConfig({ SITE_URL: "https://fireballstudios.co.uk/", NOINDEX: "false" }, false));
  const videos: Record<string, string>[] = [];
  const visit = (value: unknown) => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (!value || typeof value !== "object") return;
    const object = value as Record<string, unknown>;
    if (object["@type"] === "VideoObject") videos.push(object as Record<string, string>);
    Object.values(object).forEach(visit);
  };
  pages.forEach((page) => visit(page.schemas));
  assert.equal(videos.length, 6);
  for (const video of videos) {
    const id = new URL(video.url).pathname.slice(1);
    assert.equal(video.uploadDate, videoMetadata[id].uploadDate);
    assert.equal(video.duration, videoMetadata[id].duration);
    assert.match(video.uploadDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(video.duration, /^PT\d+S$/);
    assert.ok(video.name && video.thumbnailUrl && video.embedUrl);
  }
});
