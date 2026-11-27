# Tina Tellis — Personal Website (v0.2)

An editorial, warm-ivory and olive personal website for a strategist exploring people, AI and the future of work. The Lab links to publicly available projects and links to a Python decision-support project pending its public visibility change.

## Run locally

Open `index.html` directly in your browser. No Node.js, Python packages or build step required.

Optional local server (requires Python):

```bash
cd tina-website
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html` — content and accessible markup
- `styles.css` — layout, colours, typography, responsive behaviour and hover animations
- `script.js` — rotating headline, scroll reveals, portfolio filters and mobile menu
- `BUILD_LOG.md` — the lessons, choices and tests behind each feature

## Publish via GitHub Pages

1. Create a new **public** GitHub repository (suggested name `personal-website`).
2. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and `BUILD_LOG.md` to its root.
3. Under **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)` and save.
4. Confirm the live URL in Pages settings. It will ordinarily be `https://tinatellis.github.io/personal-website/`.
5. Test on desktop and mobile. Only then decide whether to add a custom domain.

## Important before publishing

- Replace the placeholder LinkedIn URL with your actual profile link.
- Add a verified business contact email or contact mechanism. There is **no functioning contact form yet**.
- Review and approve every public claim about experience, services and technical sophistication.
- Verify each linked GitHub Pages project is live.
- The Bottlers FC link is included at the owner’s request; change repository visibility only after reviewing files, commit history and workflow logs for sensitive information. Until then, visitors without access cannot open it.
- Some research datasets are manually maintained and may become stale; explain currency and limitations in public case studies.

## Editorial position

The site differentiates established professional skills from emerging technical experimentation. It does not claim autonomous AI agents where the code only provides rules-based modelling or GitHub Actions automation.
