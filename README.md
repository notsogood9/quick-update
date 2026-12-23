# Ashmiti Enterprise

Printing and IT service website built with Next.js, React, TypeScript and Tailwind CSS.

Start with **[SETUP-AND-CHANGES.md](SETUP-AND-CHANGES.md)** for configuration, the exact redirect mapping, changes and owner checks. See **[VERIFICATION.md](VERIFICATION.md)** for validation results.

```sh
npm ci
# Copy .env.example to .env.local and configure the actual public website origin.
npm run dev
```

Production builds require `NEXT_PUBLIC_SITE_URL`. Do not guess the domain.

Main locations:

- `src/app/`: pages and metadata routes.
- `src/app/componets/`: existing component directory (spelling retained to avoid unnecessary import changes).
- `src/lib/business.ts`: shared contact information and enquiry endpoint.
- `src/lib/seo.ts`: domain and page metadata helpers.
- `src/lib/blog-posts.ts`: shared article content.
- `src/lib/service-details.ts`: service-specific guidance.
- `redirects.json`: permanent legacy-service redirects.
- `public/`: supplied images and fonts.
- `scripts/`: enquiry and production route checks.

The ZIP contains source only: install dependencies and build using the confirmed deployment configuration. No live website or Google Business Profile changes were made when preparing this archive.
