# Ingenium Recrutement

Bilingual static website for Ingenium Recrutement, built with React, TypeScript, and Vite. The page follows the supplied Ingenium recruitment concept deck.

The project uses Rollup's WASM distribution so Vite does not need its native Windows binding, which may be blocked by some Windows security policies.

## Run locally

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm run lint
npm run build
```

The production files are written to `dist`. GitHub Actions deploys that directory to GitHub Pages when changes are pushed to `main`.

## GitHub Pages setup

1. Push this repository to GitHub.
2. In the repository settings, enable Pages and select **GitHub Actions** as the source.
3. Configure the DNS records for `ingenium-recrutement.fr` with your domain provider using GitHub Pages’ current custom-domain instructions.
4. After GitHub verifies the domain, enable HTTPS in the Pages settings.

No DNS changes are made by this project. The address `contact-us@ingenium-recrutement.fr` is a provisional contact taken from the concept deck; confirm or replace it before launch. Founder biographies, portraits, and legal details also need to be completed. See [ingenium-website.spec](./ingenium-website.spec).
