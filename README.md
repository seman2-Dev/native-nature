# NATIVENATURE

Discover the Natural Heritage of Every Nation.

Frontend-only Next.js app. Status: Phase 2 (design system) complete. The homepage is a placeholder.

## Run locally

Needs Node 20.19 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev            # http://localhost:3000, preview at /design-system
```

## Checks

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium   # once, on your own computer
npm run test:e2e                  # run after build
```

## Move into your GitHub repository

Unzip the source, then from inside the `nativenature` folder:

```bash
git init -b main
git add .
git commit -m "Phase 2: design system"
git remote add origin <your-repository-url>
git push -u origin main
```

If the repository already has commits (such as a README or licence), clone it instead,
copy these files into the clone, review `git status`, then commit and push.

## Deploy

Import the repository in Vercel and set `NEXT_PUBLIC_SITE_URL` to the live address.
