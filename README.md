# samsung-phones-timeline 📱

<!-- prettier-ignore-start -->

[![github-ci](https://github.com/piecioshka/samsung-phones-timeline/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/samsung-phones-timeline/actions/workflows/ci.yml)
![node](https://img.shields.io/badge/node-%3E%3D22.12-5fa04e.svg)
![astro](https://img.shields.io/badge/built%20with-Astro-ff5d01.svg)
![typescript](https://img.shields.io/badge/built%20with-TypeScript-3178c6.svg)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://piecioshka.mit-license.org)

<!-- prettier-ignore-end -->

Timeline of every smartphone Samsung announced for Europe or the US since 2009, from the first Galaxy and the Bada-powered Wave to the latest Galaxy S, Z Fold and budget Galaxy A. Phones are grouped by the day they were announced, so Galaxy Unpacked days sit next to quiet budget-phone listings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/timeline-dark.png">
  <img alt="Samsung Phones Timeline - timeline" src="docs/screenshots/timeline-light.png">
</picture>

## Features ✨

- 🗓️ Newest-first timeline grouped by year and by announcement day
- 🎤 Launch events name the days that had one (_Galaxy Unpacked, MWC, IFA; filled marker_); press releases and quiet listings get a hollow marker
- 🌍 Every card says where Samsung sold the phone: Europe, the US or both
- 🔍 Series pages for Galaxy S, Note, Z, A, M, J, XCover, other Galaxy lines and the non-Galaxy phones (_Wave, Omnia, Focus, Ativ, US carrier models; each has its own URL_)
- 📚 Product families index at the bottom of every page, each with its model count and years, expandable to the list of its models
- 🔮 Rumors section above the timeline with the phones the press expects next, sources named on every card and kept out of the counts
- 🔗 Every card links to its source page (_Samsung, Wikipedia or another reference_)
- 📅 Dates in ISO format; when only the month of an announcement is known, the timeline says so instead of guessing a day
- ⏩ Year links to jump straight to any year
- 🌗 Light and dark themes with a switch that remembers your choice
- 🇬🇧🇵🇱 English and Polish versions (_Polish lives under `/pl`_)
- ⚡ Fully static HTML built with Astro, with JSON-LD, Open Graph cards, sitemap and a Content Security Policy
- ♿ WCAG 2.1 AA checked by axe-core in both themes on every CI run

## Scope 🎯

- ✅ Every smartphone Samsung announced from 2009 on and officially sold in Europe (EU, EEA, UK) or the US, on any OS: Android, Bada, Windows Mobile, Windows Phone and Symbian
- ✅ US carrier exclusives with their own name and design (_Galaxy S4 Active, Galaxy Stellar, Intercept_)
- 📅 Dates are the day of the public announcement, not the day the phone shipped
- 📐 One entry per distinct product: carrier, storage, color, dual-SIM and regional versions of one phone are merged (_the US Captivate and Vibrant are the Galaxy S_); phones sold side by side under different names are separate (_Galaxy A52 and A52 5G_)
- ❌ Models sold only in China, India, Korea, Japan or other regions (_Galaxy C, F and W lines_)
- ❌ Tablets, watches, feature phones, media players and cameras

## Contributing 🤝

Setup, scripts, tests, deployment and the dataset format: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Disclaimer ⚠️

An independent, unofficial project, not affiliated with or endorsed by Samsung Electronics. Samsung, Galaxy and the product names are trademarks of Samsung Electronics Co., Ltd.

## License 📄

[The MIT License](https://piecioshka.mit-license.org) @ 2026
