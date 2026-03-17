---
name: bun-ai-html-to-pdf-generator
overview: Set up a Bun-based TypeScript script that uses the Vercel AI SDK to turn prompts into HTML via an LLM, convert that HTML into a PDF, save it into a static folder, and return a URL to the PDF.
todos:
  - id: setup-project
    content: Initialize Bun project and install AI SDK + Puppeteer dependencies.
    status: pending
  - id: config-env
    content: Add config helper to read OPENAI_API_KEY and related env vars.
    status: pending
  - id: ai-html-helper
    content: Implement generateHtmlFromPrompt(prompt) using the AI SDK.
    status: pending
  - id: html-pdf-helper
    content: Implement htmlToPdf(html, outputPath) using Puppeteer under Bun.
    status: pending
  - id: cli-index
    content: Implement index.ts CLI that accepts a prompt, generates HTML, converts to PDF, and prints the PDF URL.
    status: pending
  - id: dx-docs
    content: Add README usage docs for running the script and accessing generated PDFs.
    status: pending
isProject: false
---

## Goal

Build an `index.ts` Bun script that:

- Reads a prompt (from CLI args or a `prompts` source you specify)
- Uses the AI SDK to generate HTML
- Converts that HTML to a PDF using a headless browser
- Saves the PDF into a static folder (e.g., `public/`)
- Prints/returns the public URL of the PDF.

## High-level design

- **Runtime**: Bun, invoked as `bun index.ts` (CLI).
- **AI SDK**: Use the Vercel AI SDK (`ai` package) with a configured model provider (e.g., OpenAI via `OPENAI_API_KEY`).
- **Prompt source**: Accept a prompt from the command line; if not provided, optionally fall back to a default string or a simple `prompts/` JSON/text file.
- **HTML→PDF**: Use Puppeteer (or Bun-compatible Chromium control) to render the HTML and export to PDF.
- **Output location**: Write PDFs into `public/pdfs/` and construct a URL like `/pdfs/<timestamp>.pdf` or with a slug.

## Detailed steps

### 1. Project setup (Bun + TypeScript + AI SDK)

- **1.1**: Initialize the project if not already done:
  - `bun init` to create `package.json` and basic structure (if missing).
- **1.2**: Add dependencies:
  - `ai` (Vercel AI SDK)
  - Model provider SDK (e.g., `openai`, `@ai-sdk/openai`, or similar depending on chosen provider)
  - `puppeteer` (or Bun-compatible fork) for HTML→PDF.
  - `zod` (optional) for runtime validation of environment variables.
- **1.3**: Configure TypeScript if needed:
  - Create `tsconfig.json` with Bun-friendly target and module settings.

### 2. Environment and config

- **2.1**: Decide how to configure the model:
  - Use environment variables like `OPENAI_API_KEY` and `MODEL_NAME`.
- **2.2**: Create a small config helper (e.g., `config.ts`) that:
  - Reads env vars.
  - Throws a clear error if required vars are missing.

### 3. AI HTML generation helper

- **3.1**: Create a module (e.g., `aiHtmlGenerator.ts`) that:
  - Exports a function `generateHtmlFromPrompt(prompt: string): Promise<string>`.
  - Uses the AI SDK to call the chosen model with instructions like:
    - “Return a complete HTML5 document for a PDF report based on this prompt. Use inline CSS suitable for printing.”
  - Ensures the response is plain HTML, not Markdown (set system prompt + user prompt clearly).
- **3.2**: Add minimal error handling:
  - Wrap the call, log errors, and rethrow with a readable message.

### 4. HTML→PDF conversion helper

- **4.1**: Create `htmlToPdf.ts` that:
  - Launches Puppeteer (headless Chromium) under Bun.
  - Opens a new page and uses `page.setContent(html, { waitUntil: "networkidle0" })`.
  - Calls `page.pdf({ path, format: "A4" })` to write a PDF file.
  - Closes the browser.
- **4.2**: Design the API:
  - `export async function htmlToPdf(html: string, outputPath: string): Promise<void>`.
- **4.3**: Add basic safeguards:
  - Ensure the output directory exists (create `public/pdfs/` if missing).

### 5. CLI prompt input handling

- **5.1**: In `index.ts`, parse CLI arguments from `process.argv`:
  - If a `--prompt "..."` argument exists, use that.
  - Alternatively, take everything after `bun index.ts` as the prompt string.
- **5.2**: Optional extension: support reading from a file in a `prompts/` folder (e.g., `--prompt-file prompts/report.txt`).

### 6. Orchestration in `index.ts`

- **6.1**: Implement main flow:
  - Read prompt from CLI (or file).
  - Call `generateHtmlFromPrompt(prompt)` to get HTML.
  - Generate a unique filename, e.g., `report-<timestamp>.pdf`.
  - Compute `outputPath` under `public/pdfs/`.
  - Call `htmlToPdf(html, outputPath)`.
  - Construct a public URL string like `/pdfs/report-<timestamp>.pdf`.
- **6.2**: Output the URL:
  - Log the URL to stdout in a consistent format (e.g., `PDF_URL=/pdfs/report-<timestamp>.pdf`).

### 7. Error handling and DX

- **7.1**: Wrap `main()` in a try/catch:
  - On failure, print an error to stderr and exit with non-zero code.
- **7.2**: Add helpful messages:
  - If no prompt is provided, print usage instructions: `bun index.ts --prompt "Your text"`.

### 8. (Optional) Integration with an existing static server

- **8.1**: Document assumption that something (e.g., a Bun HTTP server, Next.js, or another static server) is serving the `public/` directory.
- **8.2**: If needed, allow a `BASE_URL` env var so the script can output absolute URLs like `https://your-domain.com/pdfs/<name>.pdf` instead of a relative `/pdfs/...` path.

## Todos

- **setup-project**: Initialize Bun project and install AI SDK + Puppeteer dependencies.
- **config-env**: Add config helper to read `OPENAI_API_KEY` and other env vars.
- **ai-html-helper**: Implement `generateHtmlFromPrompt(prompt)` using the AI SDK.
- **html-pdf-helper**: Implement `htmlToPdf(html, outputPath)` using Puppeteer.
- **cli-index**: Implement `index.ts` to glue prompt input, HTML generation, PDF creation, and URL output together.
- **dx-docs**: Add a short README section explaining how to run `bun index.ts` and where PDFs are stored/served.
