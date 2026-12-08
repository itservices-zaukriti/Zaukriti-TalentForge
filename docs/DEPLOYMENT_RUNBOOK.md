# Website deployment and rollback runbook

## Hosting and rollback

On 8 December 2026, the apex and `www` resolved to the same host. The apex
served a page titled `TUD` over HTTP through Caddy. The eight historical GitHub
production deployment records are from Vercel and report canceled or failed
deployments. Confirm the active hosting project and document the treatment of
the existing site before cutover. The relaunch requires no application secrets.

## Pre-deployment checks

1. Verify the routing and deployment method on the confirmed host.
2. Record the active document root or upstream, the deployed revision or image,
   and a recoverable copy of the active site and relevant host configuration.
3. Confirm `zaukriti.ai` and `www.zaukriti.ai` only; do not alter MX records or
   product subdomains.
4. Run `npm ci`, `npm run typecheck` and `npm run build`.
5. Review the preview deployment on desktop and mobile before promoting it.

The existing Next.js server deployment uses `npm run build` and `npm start`.
For Caddy or another static host, `npm run build:static` exports `out/`. Serve
existing paths or their `.html` equivalents and use `404.html` for missing
routes. Reproduce the application's security headers and the approved legacy
domain redirects at the host. Stage the new document root separately, then
switch the confirmed site route only after checking the preview and recording
the previous target for immediate rollback.

## Rollback

- Restore the recorded active deployment and routing on the confirmed host.
- The `v1.2-stable` tag preserves the old TalentForge source. Use it only when
  intentionally restoring TalentForge and after reviewing its dependencies and
  application environment.
- Recheck SSL, canonical redirects, forms and domain routing after rollback.

## Production acceptance

- HTTPS valid on apex and `www`
- Navigation, sitemap and robots endpoints respond
- All 17 public routes render without runtime errors
- No product secrets appear in client output
- Enquiry forms open a reviewable email without storing website form data
- Product claims retain their maturity and professional-responsibility language
