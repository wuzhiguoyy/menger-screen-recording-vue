# MengEr Recorder — Official Website

Vue 3 + Vite + vite-ssg pre-rendered official site for MengEr Recorder (猛贰录屏).

- Preview: https://nebu.nat100.top/menger-site/
- Pages: home, features, cloud-editing, download, FAQ, privacy, terms (all pre-rendered real HTML)
- SEO: per-page title/description/keywords/canonical/OG/Twitter, Organization, SoftwareApplication, FAQPage, WebPage & BreadcrumbList JSON-LD, sitemap.xml, robots.txt, 404, webmanifest
- Download: `/download` links to the Windows EXE installer `MengErRecorder-Setup-0.8.0.exe` (stored locally in `public/downloads/`, not committed because ~220 MB)
- Build: `pnpm install && pnpm build` (Node 22+)
- Domain: set `VITE_SITE_URL` in `.env` then rebuild; Vite base is derived automatically. See README.md for Bing verification, Nginx preview deployment and installer details.

Brand assets are the registered MengEr Recorder marks supplied by the owner (watermark-free cropped versions in `public/brand/`). The site honestly marks the current v0.8 preview capabilities and known in-progress panels.
