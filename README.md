# blm-ui

Marketing site for **Blue Lake Management** at https://bluelakemanagement.com.

Next.js 16 (App Router) static export + Tailwind 4, served from a private S3
bucket through CloudFront, with all infrastructure in Terraform. Same
architecture as [`personal-site-ui`](https://github.com/gfilippini83/personal-site-ui),
built from the shared [`terraform-modules`](https://github.com/gfilippini83/terraform-modules).

```
app/              routes: / · /services/ · /about/ · /contact/ · 404, robots, sitemap
components/       header, footer, section and card layout pieces
content/site.ts   all copy and contact details (PLACEHOLDER text marked there)
infrastructure/   Terraform root for account 022835431222 (see infrastructure/README.md)
scripts/deploy.sh versioned, atomic deploys and rollbacks
.github/          plan / apply / deploy workflows (GitHub OIDC, no stored keys)
```

## Develop

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export to out/
```

## Deploy

Pushes to `main` that touch the app build and publish automatically. Locally
(with `AWS_PROFILE=blm-prod`):

```bash
./scripts/deploy.sh publish          # build, upload to releases/<sha>/, go live
./scripts/deploy.sh list             # releases; * marks the live one
./scripts/deploy.sh activate <id>    # roll back / forward
```

## Email

`hello@bluelakemanagement.com` (or any alias you set up) is received by
ImprovMX and forwarded; outbound mail is sent through Amazon SES. DNS for both
is managed in Terraform; setup steps are in
[infrastructure/README.md](infrastructure/README.md#email-improvmx-in-ses-out).
