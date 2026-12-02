# PixelForge — AI Website Studio

Mobile-first visual website builder with local-first projects, responsive canvas, drag-and-drop blocks, HTML export and an optional Cloudflare Workers AI design assistant.

## Requirements
- Node.js 20+ and npm 10+

## Local development
```bash
npm install
npm run typecheck
npm test
npm run build
npm run dev
```

## Features in this build
- Responsive desktop and mobile/PWA application shell
- Local IndexedDB project persistence
- GrapesJS visual editor with draggable sections, text, image, button and columns blocks
- Desktop / tablet / mobile canvas preview
- AI design assistant endpoint (`POST /api/ai/generate`)
- HTML export with embedded CSS
- Dark dashboard theme and custom PixelForge app icon

## Enable AI on Cloudflare
The AI assistant is server-side and requires a Cloudflare Workers AI binding. `wrangler.toml` includes `binding = "AI"`. Deploy the Worker to a Cloudflare account with Workers AI enabled. The browser never receives an AI provider key. Local Vite mode does not automatically run the Worker; use `npx wrangler dev` for the API, and configure Vite proxying if running the frontend and Worker on separate ports.

## Important limitations
- Projects are currently stored on this device; account login and multi-device cloud sync are not implemented yet.
- Export currently downloads a single self-contained HTML file. ZIP packaging and one-click publishing are future work.
- AI requires Cloudflare Workers AI deployment and may be subject to Cloudflare account limits.
- This build has not yet been tested against your GitHub Actions workflow. Run the commands above locally before merging/deploying.
