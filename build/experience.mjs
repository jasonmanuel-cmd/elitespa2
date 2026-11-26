/**
 * Reusable, dependency-free automotive experience.
 * These sections use existing project media, with an original SVG glass mask.
 * They do not price services, collect data, or submit quote requests.
 */

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

// Paths trace only the side glass of the existing 1024 × 1024 concept image.
// The mask is a visual effect, not an optical or product-performance model.
const glassMask = `
  <path d="M249 433 Q280 421 315 416 L299 449 L270 451 Z" />
  <path d="M321 414 Q380 406 454 407 L460 468 L302 462 Z" />
  <path d="M482 408 Q557 411 628 437 L634 454 L620 456 L624 476 L495 470 Z" />`;

function tintVisual(id, { cinematic = false } = {}) {
  return `<svg class="tint-visual${cinematic ? " tint-visual--cinematic" : ""}" viewBox="0 245 1024 576" preserveAspectRatio="${cinematic ? "xMidYMid slice" : "xMidYMid meet"}" role="img" aria-labelledby="${id}-image-title ${id}-image-desc">
    <title id="${id}-image-title">Illustrative window tint on a concept vehicle</title>
    <desc id="${id}-image-desc">An existing generated showroom image with a dark overlay on the side windows. This is not a photograph of a completed client project or an accurate film sample.</desc>
    <image href="/assets/images/projects/window-tint.webp" x="0" y="0" width="1024" height="1024" />
    <g class="tint-visual__glass" fill="#02060c">${glassMask}</g>
  </svg>`;
}

export function cinematicSection({ id = "finish-experience" } = {}) {
  id = escapeHtml(id);
  return `
    <section class="experience-film" id="${id}" data-experience-film aria-labelledby="${id}-title">
      <div class="experience-film__stage">
        <div class="experience-film__visual" aria-hidden="true">
          <img class="experience-film__first" src="/assets/video/hero-poster.webp" alt="" width="1280" height="720" loading="lazy" decoding="async" />
          <div class="experience-film__second">${tintVisual(`${id}-scene`, { cinematic: true })}</div>
          <div class="experience-film__shade"></div>
          <div class="experience-film__beam"></div>
        </div>
        <div class="container experience-film__content">
          <div class="experience-film__topline">
            <span class="experience-kicker">The finishing touch</span>
            <span class="experience-film__index" aria-hidden="true"><span data-film-index>01</span> / 03</span>
          </div>
          <h2 id="${id}-title">Your vehicle.<br /><span>A new perspective.</span></h2>
          <p class="experience-film__intro">Protection, finish, and a look that feels like you.</p>
          <div class="experience-film__bottom">
            <div>
              <div class="experience-film__chapters" aria-label="Experience chapters">
                <span data-film-chapter="0" class="is-active">01 <strong>The finish</strong></span>
                <span data-film-chapter="1">02 <strong>The detail</strong></span>
                <span data-film-chapter="2">03 <strong>Your shade</strong></span>
              </div>
              <p class="experience-film__caption">Concept imagery. Explore the look, then discuss the real options.</p>
            </div>
            <a class="experience-text-link" href="/services/window-tint.html">Explore window tint <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="experience-film__progress" aria-hidden="true"><span></span></div>
      </div>
    </section>`;
}
