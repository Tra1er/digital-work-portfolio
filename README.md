# Digital Works

![Digital Works — Built with care. Made to work.](assets/aurora-banner.svg)

[Visit portfolio](https://tra1er.github.io/digital-work-portfolio/) · [Services](https://tra1er.github.io/digital-work-portfolio/services.html) · [Ko-fi](https://ko-fi.com/digitalworks1)

Independent development portfolio for websites, applications, automation and data workflows. The Aurora / 02 visual identity uses a near-black canvas, the original purple-to-emerald spectrum, custom contour artwork and optional CSS motion.

## Explore the work

| Project | Demonstration |
| --- | --- |
| [Northline Supply](demo-store.html) | Storefront, product variants, shopping bag and simulated checkout |
| [Stockroom](demo-operations.html) | Inventory management, search and export |
| [Haven Studio](demo-bookings.html) | Service website and simulated booking flow |
| [Workboard](demo-projects.html) | Project pipeline, task editing and local persistence |

These are fictional, self-contained demonstrations, not paid client case studies or live businesses.

## Open-source tools

- [DevReclaim](https://github.com/Tra1er/devreclaim) — read-only developer storage scanner. [Download v0.1.0 preview](https://github.com/Tra1er/devreclaim/releases/tag/v0.1.0).
- [PackProof](https://github.com/Tra1er/packproof) — file inspection and verified ZIP packaging. [Download v0.1.0 preview](https://github.com/Tra1er/packproof/releases/tag/v0.1.0).

## Run locally

From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. The site uses static HTML, CSS and JavaScript; no frontend build is required. GitHub Pages serves the main branch.

## Design and maintenance

- `assets/portfolio-v2.css`: base layout and components.
- `assets/refinement.css`: foundational showcase layouts.
- `assets/aurora-studio.css`: Aurora / 02 studio design, project gallery, responsive layouts and reduced-motion rules.
- `assets/aurora-field.svg`: original gradient contour artwork.
- `assets/aurora-motion.js`: optional animation pause control.
- `assets/portfolio-v2.js`: navigation and enquiry form.
- `assets/demo-suite.mjs`: interactive demo behavior.
- `assets/aurora-banner.svg`: studio branding.

The enquiry form opens a prefilled email or copies a brief. It does not submit data to a backend. Project scope, price, delivery and payment are agreed individually; do not enter sensitive information into the public demos. The portfolio is not an automated payment or order-processing system.

See [PORTFOLIO_V3.md](PORTFOLIO_V3.md) for prior implementation details. The [profile README template](GITHUB-PROFILE.md) can be used in the public `Tra1er/Tra1er` profile repository.
