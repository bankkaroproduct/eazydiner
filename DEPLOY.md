# Deploy: GitHub + Vercel

Repo: https://github.com/bankkaroproduct/eazydiner · Vercel serves the prebuilt `site/` folder (no build step on Vercel).

| URL | What it shows |
|---|---|
| `/` | The four EazyDiner app screens with the Shop & Earn entry points (`site/index.html`) |
| `/app` | The Shop & Earn app on its own (`site/app.html`). Add `#u=burg&from=home` to open as another member (metro, burg, kabir, priya) |

## First time (about 5 minutes)

1. **Push to GitHub.** In Terminal, inside this folder:
   ```
   bash deploy.sh
   ```
   If git asks you to sign in, use your GitHub account that has access to `bankkaroproduct`.
2. **Connect Vercel.** Open https://vercel.com/new → *Import Git Repository* → pick `bankkaroproduct/eazydiner` → leave Framework as **Other** → **Deploy**. `vercel.json` already sets the output folder and turns off the build.
   (Or from Terminal: `npx vercel --prod` and follow the prompts.)

## After changes

Run `bash deploy.sh` again. Vercel redeploys on every push to `main`.

## What is not uploaded

`env/.env` (API keys), `.venv/`, `dist/` and `node_modules/` are in `.gitignore`. The deployed site is static: it does not use the local server in `server/` or any API key.
