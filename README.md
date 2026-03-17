# ai-document-generator

## Setup

- **1. Install dependencies**

```bash
bun install
```

- **2. Configure environment**

Create a `.env` file (if you have not already) and set:

```bash
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_key
AI_GATEWAY_MODEL=openai/gpt-4o                 # or another 'creator/model' ID via Gateway
BASE_URL=http://localhost:3000                 # optional, base URL serving ./public
```

Make sure whatever serves your site (Bun server, Next.js, etc.) exposes the local `public/` directory so that `/pdfs/*.pdf` URLs are reachable.

## Usage

Run the CLI with a prompt:

```bash
bun run index.ts --prompt "Create a one-page PDF about our product roadmap."
```

On success, it prints:

```bash
PDF_URL=/pdfs/report-<timestamp>.pdf
```

or, if `BASE_URL` is set:

```bash
PDF_URL=http://localhost:3000/pdfs/report-<timestamp>.pdf
```

The PDF files are written under `public/pdfs/`.

This project was created using `bun init` in bun v1.3.2. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

