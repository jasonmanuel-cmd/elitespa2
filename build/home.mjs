import { shop } from "./shop-content.mjs";
import { SITE } from "./partials.mjs";

const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const services = [
  ["01","Stone chips","Paint protection film","A clear film takes the hits on the bumper, hood and mirrors.","paint-protection-film"],
  ["02","Wash swirls","Paint correction","Polishing reduces fine marks in the clear coat. Deep scratches need an inspection.","paint-correction"],
  ["03","Easier washing","Ceramic coating","A slick surface helps dirt release. It won’t stop a stone chip.","ceramic-coatings"],
  ["04","Cabin heat","Window tint","Choose film for heat rejection and visibility, not just darkness.","window-tint"],
];
const others = [["Mobile detailing","mobile-detailing"],["Vinyl wraps","vinyl-wraps"],["Restoration","vehicle-restoration"],["Overspray removal","overspray-removal"]];
const arrow = '<span aria-hidden="true">↗</span>';

function workmanship(pair) {
  if (!pair) return `<div class="field-study">
    <figure><img src="/assets/images/projects/ppf-detail.webp" alt="Illustration of clear film being fitted over a hood" loading="lazy" width="1024" height="1024"><figcaption>FINISH STUDY  /  PPF INSTALLATION · ILLUSTRATION</figcaption></figure>
    <div><p class="folio">02 / The detail</p><h2 id="study-title">Look at the edges.</h2>
    <p>Follow the film around the corner of the hood. Some edges can tuck behind a panel; others need a clean cut line. Ask which edges will be visible on your car before choosing coverage.</p>
    <a class="inline-action" href="${SITE.instagram}">See more from the shop ${arrow}</a></div></div>`;
  return `<div class="job-proof"><p class="folio">02 / Shop work</p><h2 id="study-title">${esc(pair.vehicle)} · ${esc(pair.panel)}</h2>
    <p>${esc(pair.service)}. Same panel and angle, before and after.</p>
    <div class="proof-pair"><figure><img src="${esc(pair.before)}" alt="Before: ${esc(pair.vehicle)} ${esc(pair.panel)}" loading="lazy"><figcaption>Before</figcaption></figure>
    <figure><img src="${esc(pair.after)}" alt="After: ${esc(pair.vehicle)} ${esc(pair.panel)}" loading="lazy"><figcaption>After</figcaption></figure></div>
    <div class="proof-controls" hidden><button type="button" data-pos="100">Before</button><label>Compare <input type="range" min="0" max="100" value="50"></label><button type="button" data-pos="0">After</button><button type="button" data-stills>Show both stills</button></div></div>`;
}

export function home(content = shop) {
  const poster = esc(content.poster || "/assets/video/hero-poster.webp");
  return `<main id="main" class="showroom">
    <section class="cover" aria-labelledby="hero-title">
      <div class="cover-image">
        ${content.video && content.poster ? `<video data-lazy-video poster="${poster}" muted loop playsinline preload="none" aria-hidden="true"><source data-src="${esc(content.video)}" type="video/mp4"></video><button class="cover-play" type="button" hidden>Pause film</button>` : `<img src="${poster}" alt="" fetchpriority="high" width="1280" height="720">`}
        <span class="frame-note">${content.poster ? "SHOP FLOOR" : "SHOWROOM STUDY · ILLUSTRATION"}</span>
      </div>
      <div class="container cover-content"><div class="cover-copy">
        <p class="folio"><i></i> Boerne, Texas &nbsp;/&nbsp; Auto restyling</p>
        <h1 id="hero-title">Keep the<br><em>factory finish.</em></h1>
        <p class="cover-deck">Clear film for highway miles. Paint correction for wash swirls. Tell us what you drive and what you want to change.</p>
        <div class="cover-actions"><button class="btn btn--primary" type="button" data-open-quote>Request a quote <span aria-hidden="true">↗</span></button>
        <a class="inline-action" href="#services">Find a service <span aria-hidden="true">↓</span></a></div>
        <noscript><p><a href="tel:${SITE.phoneHref}">Call ${SITE.phone} for a quote</a></p></noscript>
      </div></div>
    </section>
    <section class="guide" id="services" aria-labelledby="guide-title"><div class="container">
      <p class="folio">01 / Service guide</p><div class="guide-intro"><h2 id="guide-title">What’s bothering you?</h2><p>Start with the problem you see on your car.</p></div>
      <div class="guide-list">${services.map(([n,issue,name,desc,slug])=>`<a class="guide-row" href="/services/${slug}.html"><small>${n}</small><strong>${issue}</strong><div><b>${name}</b><p>${desc}</p></div>${arrow}</a>`).join("")}</div>
      <nav class="also" aria-label="Other services">${others.map(([name,slug])=>`<a href="/services/${slug}.html">${name} ${arrow}</a>`).join("")}</nav>
    </div></section>
    <section class="study section" id="work" aria-labelledby="study-title"><div class="container">${workmanship(content.pair)}</div></section>
    ${content.review ? `<section class="container shop-review"><p class="folio">Customer review</p><blockquote>${esc(content.review.text)}</blockquote><cite>${esc(content.review.author)} · <a href="${esc(content.review.url)}">Google review</a></cite></section>` : ""}
    <div class="container shop-promo"><button type="button" data-open-quote aria-label="Request a detailing quote from Elite Auto Spa"><img src="/assets/images/brand/promo.webp" alt="" loading="lazy" width="1097" height="234"></button></div>
    <section id="service-area" class="visit"><div class="container visit-layout"><div><p class="folio">03 / Contact the shop</p><h2>Bring us your questions.</h2><p>Based in <a href="/locations/boerne-tx.html">Boerne</a>, serving <a href="/locations/san-antonio-tx.html">Greater San Antonio</a>. Ask about mobile detailing at your address.</p></div>
    <div><button class="btn btn--primary" type="button" data-open-quote>Request a quote ${arrow}</button><a class="shop-phone" href="tel:${SITE.phoneHref}">${SITE.phone}</a><small>We’ll confirm scope and timing with you.</small></div></div></section>
  </main>`;
}
