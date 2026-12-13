# Ore

Ore turns a website into a brand system, then makes on-brand images, videos and ad creatives from it. Paste a URL and you get the palette, type, logo, tone and a working asset library instead of starting from a blank canvas.

Live at [itsore.com](https://itsore.com).

![Ore landing page](docs/home.png)

![Feature overview](docs/features.png)

## What it does

- **Brand extraction.** A URL is scraped for title, logo, palette, fonts, tagline and a screenshot, then a vision model writes the tone and aesthetic. Extractions are cached per URL so the same site is never paid for twice.
- **Brand chat.** Brand context is embedded into pgvector, so questions about a brand retrieve the relevant slice rather than the whole site.
- **Images.** `gpt-image-2` produces shots from 1:1 to 21:9, with the brand kit injected into the prompt and the logo passed as an edit reference. Images can be regenerated, refined, resized, vectorised and exported.
- **Videos.** A blueprint is written by an LLM, turned into a Remotion scene, then bundled and rendered to MP4 on the server.
- **Teams.** Shared workspaces with pooled credits, member roles and per-member usage.
- **Billing.** Dodo Payments subscriptions behind a signature-verified webhook, monthly credit grants per plan, and metered credits for every generation.

## Stack

Next.js 16 (App Router) and React 19 on TypeScript, Tailwind with shadcn/ui, Supabase for auth, Postgres, storage and pgvector, OpenAI `gpt-image-2` for images, Groq (`qwen3-32b` for scene code, `llama-4-scout` for vision) for text and tagging, Remotion with ffmpeg for video, sharp for image work, Dodo Payments for billing, Sentry for errors.

## How it fits together

```
src/app/            marketing pages, workspace dashboard, route handlers under app/api
src/components/     UI, studio panels, editors
src/lib/            validations, video templates, credit helper, in-browser compiler
src/utils/supabase/ browser, server and service-role clients
```

A generation request runs auth, rate limit, balance check, **credit charge**, provider call, storage upload, then the Postgres row. Credits are taken before the provider is called, and the same amount is refunded if anything after that fails. A user never receives an asset they were not charged for, and never pays for a run that produced nothing.

## Running it locally

Node 22+ and a Supabase project. Copy `.env.example` to `.env.local` and fill it in. Nothing in this repo contains a key.

```bash
npm install
npm run dev
```

The marketing pages run with no keys at all. Brand extraction, generation, teams and billing need Supabase. Image and video generation need `OPENAI_API_KEY` and `GROQ_API_KEY`.

The database expects `credit_balances`, `credit_transactions`, `brand_images`, `brand_videos` and `rate_limits` tables, plus the `deduct_credits_v2` and `refund_credits` functions. Storage uses a `generated-images` bucket.

Video rendering needs Chromium. The Dockerfile installs it with ffmpeg; locally, Remotion downloads its own or you can point `CHROME_PATH` at an existing binary.

## Docker

```bash
docker build -t ore .
docker run -p 3000:3000 --env-file .env.local ore
```

The image is a three-stage build (deps, build, runner) with ffmpeg and Chromium present for server-side rendering.

## Licence

No licence file. All rights reserved.
