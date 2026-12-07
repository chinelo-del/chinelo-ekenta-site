# Assumptions

Decisions made without asking, so the build could carry on.

1. **Portraits.** The build environment could not reach chineloekenta.com, so the photos were not downloaded at build time. Until `src/assets/photos/hero.jpg` and `src/assets/photos/brief.jpg` exist, the arches show a soft illustrated placeholder (no stock photo, no AI face). Drop the two portraits in with those names and rebuild: they are picked up automatically and served as AVIF and WebP. The four WhatsApp images were not reviewed for the same reason, so none of them are used.
2. **Wordmark.** "chinelo" is set in live Bodoni Moda italic text next to an inline SVG heart, rather than outlined SVG paths, so it stays crisp and selectable. The favicon and apple-touch-icon are the heart alone on ballet pink.
3. **Motion.** Vanilla TypeScript with requestAnimationFrame and IntersectionObserver instead of GSAP: same effects, less JavaScript.
4. **Progress chip on very small phones.** Under 440px wide the chip shows "3/9 ✓"; the full "3 of 9 ticked" text is still there for screen readers.
5. **Ticking tall sections.** A section counts as ticked when 40 percent of it is in view, or 40 percent of the screen height for sections taller than the screen (otherwise very tall sections could never be ticked).
6. **Spinner.** Wheel segments are numbered 1 to 6 and match the numbered list of all six results underneath, so no new copy was needed on the wheel.
7. **Boarding passes** use "FROM Jos" and "GATE Soon" as their fields.
8. **Footer** sits inside the plum contact section as requested, as that section's `footer` element.
9. **Canonical URL** defaults to https://chinelo-ekenta.space.fast. Set `SITE_URL` when building for another domain (see README).
10. **Intro** is skipped when a page is opened with a #hash (for example from a shared link to one section), as well as for reduced motion and after the first visit in a session.
