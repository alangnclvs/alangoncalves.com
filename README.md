# alangoncalves.com

Personal site of Alan Gonçalves, AI Engineer. Next.js (App Router, TypeScript), plain CSS on the design system tokens, deployed on Vercel from `main`.

## Run locally

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

## Branches

Work happens on one branch per step (`feat/...`, `fix/...`, `docs/...`), merged into `develop`. `develop` is merged into `main` with `--no-ff` only for a release: a push to `main` deploys the live site.
