# Afterglow — College Fest

A responsive, single-page college fest website built with React, Vite, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Security notes

This is a static frontend. Its code and any data sent to browsers are public, so do not put secrets, private competition answers, or authorization decisions in frontend files. The production build is minified and omits source maps; this raises the effort of casual inspection but does not hide code or guarantee resistance to AI tools.

`public/robots.txt` asks compliant crawlers not to index or crawl the site. This is advisory, not access control. Server-side rate limiting, request monitoring, CAPTCHA, authentication, and protected administration require a backend or hosting-provider controls and are not implemented by this project.
