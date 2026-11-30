# Digital Works portfolio refresh (v2)

A static English-only portfolio focused on six development services. Main navigation: Home, Services, Showcase, Get a quote. Ko-fi promotion and email-based quote form are integrated. The old Creator Lab public page is replaced by five interactive showcases. The former studio source remains in Git history; its CSS/JS and the Song Studio and Cloudflare Worker files are untouched. No live AI endpoint or Turnstile script is loaded by the new public pages. No paid API, analytics, account system, payment processing or backend is introduced.

## Review locally
From the repository root run `python -m http.server 8000`, then open http://localhost:8000/ and http://localhost:8000/studio/. Use the feature branch or a worktree. No package install is required. Run `node --test studio/demo-tests.mjs` for arithmetic and fixed-data logic. On mobile check the four-item menu, service CTA, form, all showcase controls and horizontal table scrolling. On desktop check print preview, CSV export and email handoff. The quote form prepares an email and never sends by itself. Booking and AI demonstrations are explicitly simulated. All other demos use fictional data. Keep client work private and quote larger builds individually.

## Deployment
Review the pull request before merging. Existing GitHub Pages configuration should continue to use main. No deployment, billing or cloud settings changed. Once merged, verify Pages deployment and all links; optionally update the existing social preview PNG and submit sitemap.xml to Search Console. Do not expose private cloud endpoints or promise live AI from the simulated demo.
