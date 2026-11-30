# Digital Works portfolio refinement

This update replaces the public Showcase link with /showcase.html and the Services link with /services.html. /studio/ redirects to the new Showcase. The old Creator Lab's assets and Song Studio files remain preserved, but are no longer linked from the public portfolio.

Four standalone demos: Northline Supply (product filters, variants, cart, checkout preview); Stockroom (inventory CRUD, filters, metrics, export and local storage); Haven Studio (service, date and sample slots, booking preview); Workboard (task CRUD, stage changes and local storage). No production payments, bookings, external API calls or backends. Sample data only; reset controls available on desktop and phone. No claims of completed client projects.

Review with `python -m http.server 8000` from the repository root, then open the home page and navigate Services and Showcase. Run `node --test assets/demo-suite.test.mjs`. Manually check store search/cart, inventory edit/reset/export, appointment date/time validation, task status/edit/reset, quote form service preselection and mobile layout. Check the browser console for errors. After merge, check Pages deployment and the new URLs; old cached /studio/ should not be used by new navigation. No cloud or billing settings changed.

No full browser or Node end-to-end testing was possible in the editing environment; local checkout failed DNS resolution. Link checks and pure data fixtures checked separately.
