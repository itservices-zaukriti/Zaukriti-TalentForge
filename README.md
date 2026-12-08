# Zaukriti.AI public website

The independent public brand website for **Zaukriti.AI**, the global brand of
Zaukriti Events Private Limited.

## Local development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run typecheck
npm run build
```

## Public capability language

Content distinguishes demonstrable capability, private alpha or pilot work,
enterprise development and future vision. Do not publish certifications,
partnerships, readiness or outcomes without verified, authorized evidence.

## Deployment

Production uses the static Next.js export on the `zaukriti-ai-production`
ChatGPT Sites project. Run `npm run build:static` and `npm run verify:static`
before packaging `out/`. No application secrets are required.
See the [deployment runbook](docs/DEPLOYMENT_RUNBOOK.md) for DNS and rollback.

## Legacy preservation

The prior TalentForge application remains recoverable in repository history and
the `v1.2-stable` tag. It is intentionally excluded from this relaunch branch so
the official website remains independent of product application code.
