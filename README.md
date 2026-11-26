# Elite Auto Spa

Static showroom website for Boerne and Greater San Antonio. HTML, CSS, vanilla JavaScript and a Vercel quote endpoint. This repository is a design handoff; publishing it to GitHub is not a website cutover.

[Mobile preview](docs/mobile.png) · [Desktop preview](docs/desktop.png)

## Run locally

```sh
pnpm install
pnpm build
pnpm dev
```

The static server is for browsing the pages, not delivering quote email. Use `pnpm test`, `pnpm test:browser` and `pnpm test:quote-browser` for isolated checks. Browser checks require Playwright Chromium or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. The quote browser test intercepts requests. Do not put provider keys or customer submissions in the repo.

## Where to edit

- `build/home.mjs`: front page. `build/shop-content.mjs`: approved proof and hero assets.
- `build/partials.mjs`: shared navigation, footer and quote form.
- `build/pages.mjs` and `build/other-pages.mjs`: service and informational pages.
- `assets/css/showroom.css`: cover, service guide, workmanship and contact sections. Fonts are self-hosted with their licences.
- `api/quote.js`: validates and sends the quote using `RESEND_API_KEY`, `LEAD_TO_EMAIL` and a verified `LEAD_FROM_EMAIL`. A provider acknowledgement is not proof of inbox delivery.

## Editorial choices

The old phone hero put several buttons and location badges over the car. The revised cover gives the car its own frame and puts the primary action on solid graphite. The mobile action bar appears after the cover scrolls away. The service guide separates impact protection, correction, easier washing and heat rejection; the other services have direct links.

The supplied EAS identity uses obsidian black, metallic silver, signature red and snow white. Optimized artwork in `assets/images/brand/` supplies the wing logo, round footer badge and clickable quote banner. The vehicle configurator is deferred.

Current images are illustrations. There is no published customer comparison, rating or testimonial. Configure only material the shop has cleared:

- `poster` and optional `video`: site-relative asset paths for an approved still and compressed MP4. The hero defaults to a 32 KB still. Phones, data saver and reduced motion use the still; on a suitable desktop the clip can play muted with a pause control.
- `pair`: `{before, after, vehicle, panel, service}`. Use two different photographs of the same panel, with matched angle, lighting and dimensions. The two stills are visible without JS. With JS, visitors can use the slider, tap either end or return to both stills.
- `review`: `{text, author, url}` with permitted verbatim text and a direct link to the original Google review.

## Before launch

Confirm public media, review attribution, visit address, hours and the legacy Wix URL inventory with the shop. The form accepts an email-only request. SMS is optional, and submitting does not reserve a time. The photo checkbox flags photos for follow-up; it does not upload a file. Confirm the signed photo-handling scope before adding storage or attachments.

Run an authorized test from the deployed form to the shop inbox with a unique test identifier. Have the recipient confirm the message, reply-to and submitted details. Keep that confirmation out of this repository. No messaging automation, subscriptions or paid add-ons are enabled.
