# Build Log — Tina Tellis website

## v0.1 — Editorial homepage and The Lab

**Goal:** Present established strategy and workforce expertise alongside honest, tangible technical experiments.

**Design:** Warm ivory (#f5f2eb), olive (#64785c), charcoal (#282922); large serif headlines and restrained typography-led movement.

**Technology:** Semantic HTML (structure), CSS (design and mobile layout), JavaScript (behaviour), GitHub Pages (planned hosting).

**Components and learning goals:**

1. Hero section: HTML headings, paragraphs and links; CSS responsive type; JavaScript decorative rotating word.
2. Service accordions: built-in HTML `details` and `summary`, meaning the fundamental open/close behaviour works without JavaScript.
3. Project gallery: HTML cards and `data-categories`; JavaScript filters based on these attributes.
4. Scroll animations: `IntersectionObserver` adds a CSS class when content enters the viewport.
5. Mobile navigation: a button changes `aria-expanded` and the nav `hidden` attribute.
6. Accessibility: skip link, semantic sections, visible hover states and reduced-motion support.

**Validation performed:** Reviewed repository structures and selected files using the connected GitHub account. Basic static checks on the generated site. Real-browser and mobile testing should be completed before publishing.

**Important limitations:** No backend, no agent, no database, no contact form. The site is an interactive *static* website. Linked apps have their own architectures.

### Try these exercises

- Change the first line of the hero in `index.html` and reload.
- Change `--olive` in `styles.css` and see which components update.
- Add an extra word in the `words` array in `script.js`.
- Add a project category and filter button, then test it.
- Turn off JavaScript and discover which features still work.

### Before version 0.2

- Confirm contact and LinkedIn details.
- Add screenshots and complete project case studies.
- Test all live links and browser accessibility.
- Perform an architecture and testing walkthrough of Bottlers FC and the trackers.

## v0.2 — Homepage refinements

Moved The Lab directly after the hero and reordered navigation and section numbers. Removed the duplicate animation array entry and footer slogan. Changed the hero location line to normal flex layout with 24px minimum spacing. Added the Bottlers FC repository link at the owner’s request; visibility still needs to be changed on GitHub. Static checks only; browser review pending.


## v0.3
Removed redundant About copy; made Bottlers FC cover a repository anchor; added mailto contact and retained GitHub. LinkedIn awaits verified profile URL. Repository visibility still needs confirmation. Lesson: anchors and mailto links.


## v1.0
Added the confirmed LinkedIn profile URL. No design changes.
