import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { JSDOM } from "jsdom";
import { cinematicSection } from "../build/experience.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const script = readFileSync(join(root, "assets/js/experience.js"), "utf8");
const css = readFileSync(join(root, "assets/css/experience.css"), "utf8");

function createPage({ html = cinematicSection(), reduced = false, mobile = false, short = false } = {}) {
  const dom = new JSDOM(`<!doctype html><html lang="en"><head><style>${css}</style></head><body>${html}</body></html>`, { runScripts: "outside-only", url: "https://preview.invalid/" });
  const { window } = dom;
  const queries = new Map();
  const frames = [];
  window.matchMedia = (query) => {
    if (!queries.has(query)) {
      const listeners = [];
      const media = { matches: query.includes("reduced-motion") ? reduced : query.includes("max-height") ? short : mobile,
        addEventListener: (_, fn) => listeners.push(fn),
        set: (matches) => { media.matches = matches; listeners.forEach((fn) => fn()); } };
      queries.set(query, media);
    }
    return queries.get(query);
  };
  window.requestAnimationFrame = (callback) => frames.push(callback);
  window.fetch = () => { throw new Error("The experience must not make network requests"); };
  window.eval(script);
  return { dom, window, document: window.document, queries,
    flush: () => { frames.splice(0).forEach((callback) => callback()); } };
}

test("scroll progress clamps, changes chapters, and supports reverse scrolling", () => {
  const p = createPage();
  const film = p.document.querySelector("[data-experience-film]");
  let top = 0;
  Object.defineProperty(film, "offsetHeight", { value: 2000 });
  Object.defineProperty(p.window, "innerHeight", { value: 1000 });
  film.getBoundingClientRect = () => ({ top });
  p.flush();
  assert.equal(film.classList.contains("is-motion-enabled"), true);
  for (const [position, phase, progress] of [[0, "01", "0.0000"], [-500, "02", "0.5000"], [-1000, "03", "1.0000"], [-2500, "03", "1.0000"], [500, "01", "0.0000"]]) {
    top = position;
    p.window.dispatchEvent(new p.window.Event("scroll")); p.flush();
    assert.equal(film.querySelector("[data-film-index]").textContent, phase);
    assert.equal(film.style.getPropertyValue("--film-progress"), progress);
  }
  p.dom.window.close();
});

test("mobile and reduced-motion modes disable pinned motion and preserve controls", () => {
  for (const options of [{ mobile: true }, { reduced: true }, { short: true }]) {
    const p = createPage(options);
    const film = p.document.querySelector("[data-experience-film]");
    assert.equal(film.classList.contains("is-motion-enabled"), false);
    assert.equal(film.getAttribute("style"), null);
    p.dom.window.close();
  }
});

test("live preference and width changes remove motion and can restore it", () => {
  const p = createPage();
  const film = p.document.querySelector("[data-experience-film]");
  p.flush();
  const reduced = p.queries.get("(prefers-reduced-motion: reduce)");
  reduced.set(true);
  assert.equal(film.classList.contains("is-motion-enabled"), false);
  assert.equal(film.getAttribute("style"), null);
  reduced.set(false); p.flush();
  assert.equal(film.classList.contains("is-motion-enabled"), true);
  p.queries.get("(max-width: 760px)").set(true);
  assert.equal(film.classList.contains("is-motion-enabled"), false);
  p.dom.window.close();
});

test("generated pages omit the studio and retain the window tint service path", () => {
  for (const file of ["index.html", "services/window-tint.html"]) {
    const dom = new JSDOM(readFileSync(join(root, file), "utf8"));
    const doc = dom.window.document;
    assert.equal(doc.querySelectorAll("[data-tint-studio], a[href='#tint-studio']").length, 0);
    const expected = 0;
    assert.equal(doc.querySelectorAll("script[src='/assets/js/experience.js']").length, expected);
    assert.equal(doc.querySelectorAll("link[href='/assets/css/experience.css']").length, expected);
    const ids = [...doc.querySelectorAll("[id]")].map((node) => node.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${file}`);
    for (const node of doc.querySelectorAll("[data-experience-film] image, [data-experience-film] img")) {
      assert.ok(existsSync(join(root, node.getAttribute("href") || node.getAttribute("src"))));
    }
    if (file === "index.html") assert.ok(doc.querySelector('#services a[href="/services/window-tint.html"]'));
    dom.window.close();
  }
  assert.equal(readFileSync(join(root, "services/ceramic-coatings.html"), "utf8").includes("experience.js"), false);
});

test("empty pages are safe and the experience introduces no lead or persistence APIs", () => {
  const p = createPage({ html: "<main>Unrelated page</main>" });
  assert.ok(p.document.querySelector("main"));
  assert.doesNotMatch(script, /fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon|\.submit\s*\(/);
  p.dom.window.close();
});
