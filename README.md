# disneysolana-meme-gen

Standalone meme generator project (separate from the website). Default stack: Node/Express API + worker adapters; web UI can be added later.

Structure:
- api/: Express REST API (POST /generate placeholder)
- worker/: provider adapters + compositor (placeholders)
- web/: (optional) Next.js UI to prompt/preview/export (not scaffolded yet)
- templates/: fonts/overlays/presets (empty)
- storage/: utils for S3/R2 later (empty)

Getting started:
- cd api && npm install && npm start
- Implement provider adapter in worker/providers/ and call from api when ready
