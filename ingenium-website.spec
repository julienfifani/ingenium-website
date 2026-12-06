# Ingenium Recrutement Website

**Status:** Initial implementation in progress. This brief records the agreed scope and the remaining content needed before launch.

## Purpose and audience

A polished, bilingual static website for Ingenium Recrutement. It introduces the firm to companies hiring software talent and to candidates considering a new role, and gives visitors a direct email contact route.

## Page structure

The site is a single responsive page with anchored navigation:

1. **Header:** Ingenium brand mark, section links, contact action, and French/English language switch.
2. **Home:** “Les bons talents. Les bons défis.”, an introduction, and links to the approach and contact sections.
3. **Our approach:** Cadrer, Identifier, Connecter — a focused, engineering-led search rather than volume recruiting.
4. **Expertise:** software development, data and AI, cloud and infrastructure, cybersecurity, and product/technical leadership.
5. **About:** founder profiles for Julien and Wael; bios and portraits are placeholders to be supplied.
6. **Contact:** email link and France-based coverage.
7. **Footer:** legal information and a short privacy notice, both requiring review and completion before launch.

## Brand and design

- Official brand name: **Ingenium Recrutement**.
- Tagline: **Talents d’exception. Solutions sur mesure.**
- Palette: burgundy `#501D36`, plum `#806078`, rose grey `#E8E0E2`, ivory `#F8F6F3`, graphite `#242126`.
- Editorial typography, confident contrast, generous spacing, and an abstract technical illustration.
- Use the supplied Ingenium mark and system font fallbacks; do not load remote fonts or third-party tracking scripts.
- Responsive layouts, visible keyboard focus, semantic landmarks, skip link, language-aware page metadata, and reduced-motion support.

## Functionality and technical scope

- React, TypeScript, and Vite with Rollup's WASM distribution; static output in `dist`. The WASM variant avoids native Rollup binaries that may be blocked by Windows application-control policies.
- One-page anchor navigation, accessible compact-screen menu, and French/English copy.
- Email-only contact; no form, account, database, or custom back end.
- No analytics or advertising trackers are included.
- GitHub Actions workflow builds and deploys the static site to GitHub Pages when changes are pushed to `main`.
- Custom domain provided: `ingenium-recrutement.fr`. `public/CNAME` is configured with this exact spelling; DNS has not been changed.

## Content still to confirm before launch

- **Email:** the deck's `contact-us@ingenium-recrutement.fr` is used as a provisional `mailto:` destination. Confirm that this address exists and should be public, or replace it.
- **Domain spelling:** confirm `ingenium-recrutement.fr` is intentional; it differs from the Ingenium brand spelling.
- **Founders:** provide Julien and Wael's biographies, expertise, portraits, and any professional profile links.
- **Expertise:** confirm the software-related areas listed on the page and add or remove any specialties.
- **Legal notice:** supply the registered company name, legal form, address, SIREN/SIRET, publication director, and other required company notices.
- **Privacy:** confirm the data-controller details, privacy wording, and retention periods for correspondence before publishing.
- **Language:** English translations are included as initial website copy; have them reviewed before launch.
- **Social links/telephone:** none are published until real destinations and contact details are provided.

## Hosting and deployment

GitHub Pages was selected for the static website. The repository needs a GitHub remote, and GitHub Pages must be enabled with **GitHub Actions** as its deployment source. The workflow is ready for pushes to `main`.

Before the custom domain can resolve, add the DNS records required by GitHub Pages at the domain provider and enable HTTPS once GitHub Pages has verified the domain. No DNS records have been changed by this project.

## Launch checks

- Confirm the contact email and domain spelling.
- Replace every founder, company, privacy, and legal placeholder with verified content.
- Review the English copy.
- Verify mobile/tablet/desktop layouts, keyboard navigation, contrast, section links, and `mailto:`.
- Run lint and the production build in GitHub Actions.
- Connect the custom-domain DNS records and confirm HTTPS before sharing the site.
