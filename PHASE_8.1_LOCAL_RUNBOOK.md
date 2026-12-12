# Phase 8.1 local runbook (Ubuntu, zsh, Node 24, npm)

Phase 8.1 needs a machine that can reach the image hosts and show you the pictures. The cloud session that built Phase 8 cannot (every image host was refused), so the acquisition itself has to run on your computer, for example with Claude Code started inside this project folder. Everything below is ready for that.

## 1. Set up and check the baseline
```zsh
unzip native-nature-phase-8.1.zip -d native-nature && cd native-nature
npm ci
npm run typecheck && npm run lint
```
Use `npm ci` as your normal user (no `sudo`). Playwright needs its browser once: `npx playwright install chromium`.

## 2. See what would be fetched
```zsh
npm run images:download -- --dry-run
npm run images:download -- --dry-run --country=bangladesh
```
Only records whose source page was checked are listed. `--include-unchecked` and `--force` are off by default; use them only with a reason.

## 3. Wikimedia Commons candidates (report only)
Open each candidate's file page in your browser first (titles are in `claude/phase-8-candidate-leads.md`). Then read the licence data from the official API:
```zsh
npm run images:commons -- "File:Sundari Tree.JPG" "File:Hilsa fish.jpg" --out=commons-candidates.json
```
It prints licence, creator and size for each file and marks `licenseAcceptable` only for CC0, public domain, CC BY and CC BY-SA. It never approves anything: look at the picture and confirm the species (white water lily must be *Nymphaea pubescens*, not *N. nouchali*) and the country.

## 4. Register an approved photograph
Add a row to `IMAGE_MANIFEST.csv` (columns: id, country, category, subject, filename, localPath, originalUrl, sourceUrl, credit, license, licenseUrl, alt, relatedContentIds ...) with `verification` = `source-page-checked`, then:
```zsh
npm run images:import
npm run images:download -- --country=bangladesh
```
Set `verification` to `verified-by-user` only after you have looked at the downloaded file.

## 5. Look at every photo
```zsh
npm run images:gallery
xdg-open IMAGE_REVIEW_GALLERY.html
```

## 6. Prepare the manual ImgBB upload
```zsh
npm run images:manifest && npm run images:report && npm run images:imgbb
```
Upload by hand from `IMGBB_UPLOAD_GUIDE.md`, paste each `https://i.ibb.co/...` link into `imgbbUrl`, rerun `npm run images:import`.

## 7. Test
```zsh
npm run typecheck && npm run lint && npm run build && npx playwright test && npm audit
```

## If you use Claude Code locally
Start it in the project folder and paste the Phase 8.1 brief. Tell it that it must open each file page, look at each downloaded picture itself, and mark anything it cannot inspect as `needs-review`. The scripts above are the tools; the judgement stays with whoever looks at the pictures.
