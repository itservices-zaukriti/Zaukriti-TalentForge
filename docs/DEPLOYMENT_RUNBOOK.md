# Website deployment and rollback runbook

## Production

- Website source branch: `codex/website-production`
- Hosting: ChatGPT Sites project `zaukriti-ai-production`
- Public hostnames: [zaukriti.ai](https://zaukriti.ai/) and [www.zaukriti.ai](https://www.zaukriti.ai/)
- DNS: GoDaddy, with `ns41.domaincontrol.com` and `ns42.domaincontrol.com` authoritative
- Current web records: apex A records `162.159.143.30` and `172.66.3.26`, and `www` CNAME `custom-domains.chatgpt.site.`

## Release

1. Run `npm ci`, `npm audit --audit-level=high`, `npm run build:static` and `npm run verify:static`.
2. Package `out/` using the existing Sites hosting manifest and save a new Site version.
3. Deploy that version to the existing audience. Check both hostnames for valid HTTPS, all 17 routes, the supplied logo and the product pages.
4. Check the mobile menu and enquiry form. An enquiry opens a draft addressed to `hello@zaukriti.ai` for the visitor to review and send.

## Rollback

Redeploy the last known-good saved version of the same Sites project. Keep the current web DNS for a normal code rollback. After redeployment, verify both hostnames, the enquiry form and [Tamil Urban Dictionary](https://tamilurbandictionary.com/).

Before the cutover, both `@` and `www` were A records pointing to `68.183.83.134` (TTL 600). Restoring those records would route traffic back to the old DigitalOcean Caddy host. Confirm access to that server, its configured routes and its certificates before using this infrastructure rollback. The old apex virtual host returned TUD over HTTP. Keep company MX records and product domains in place.
