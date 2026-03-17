# Quotation Builder — Master Specification (v2.1)

Deterministic, A4 print-ready, Swiss-design quotation generator.

This spec enforces:
- consistent layout
- predictable pagination
- zero hallucinated content
- strict validation

If any required data is missing → generation MUST fail.

---

# 1. Output Rules

## Format
- HTML only
- Browser → Print to PDF

## File Naming Convention

Quotation files must follow this naming pattern:

```
{project-name}-{ddmmyyyy}-v{version}.html
```

Examples:
- `snap-passport-01022026-v1.html`
- `acme-dashboard-15032026-v2.html`

Rules:
- project-name: lowercase, hyphen-separated
- date: ddmmyyyy format (no separators)
- version: starts at v1, increment for revisions

Email quotation files follow the same pattern with `email-` prefix:

```
email-{project-name}-{ddmmyyyy}-v{version}.html
```

Examples:
- `email-snap-passport-01022026-v1.html`
- `email-acme-dashboard-15032026-v2.html`

## Page Setup
- A4 size
- Fixed print layout
- Header + Content + Footer on every page
- Footer contains page number

## Pagination Model (IMPORTANT)

This document uses a HYBRID pagination system:

Two section types:

### A. Page-Isolated Sections (forced new page)
- Always start on a new page
- Cannot share page with another section
- Occupies minimum 1 page

### B. Continuous Sections (flow layout)
- May span multiple pages
- Can flow naturally across page breaks

---

# 2. Section → Page Mapping (STRICT)

## Page-Isolated (forced page break before)

Each of these MUST start on a new page:

1. Cover
2. Table of Contents
3. Company Introduction
4. Our Process
5. Project Overview
6. Technology & Infrastructure
7. Delivery Timeline
8. Pricing & Payment
9. Terms & Conditions
10. Appendix

Rules:
- One section per page minimum
- No two isolated sections on same page
- Extra blank space allowed (do NOT compress)

## Print Overflow Prevention (CRITICAL)

Certain pages tend to overflow during browser print. Apply these rules:

**Page 5 — Project Overview:**
- ALL sections use `--compact` classes
- Background: 1-2 sentences max
- Client Requirements: 5 items max
- Key Pain Points: 3 items max
- Proposed Solution: 1-2 sentences max
- Expected Outcomes: 3 items max

**Page 9 — Timeline:**
- Key Milestones: use `--compact`, 5 items max
- Total Duration box: use `--compact`

**Page 10 — Pricing:**
- Payment Terms box: use `--compact`, 1-2 sentences

**Page 11 — Terms & Conditions:**
- ALL 6 sections use `--compact` classes
- Each section: 2-3 items max
- Merge related items (e.g., "Domain, hosting, SSL")
- Shorten text aggressively

**Content Reduction Rules:**
- Max 3 bullet points per section on tight pages
- Merge related items into single bullets
- Remove redundant words
- Use semicolons to combine related info

---

## Continuous (flow across pages)

These sections may span multiple pages:

- Scope of Work (SOW)

Rules:
- Unlimited pages allowed
- Natural table flow
- Page breaks allowed inside table
- No artificial splitting

Reason:
SOW size varies heavily and must not force blank pages.

---

# 3. Cover Page Layout (STRICT)

The cover page has a specific vertical layout with fixed spacing:

```
┌──────────────────────────────────────────────────────────┐
│  [LOGO]                              [DOC TYPE & ID]     │
│                                                          │
│                                                          │
│                   PROJECT TITLE                          │
│                   Project subtitle                       │
│                                                          │
│                                                          │
│  ──────────────────────────────────────────────────────  │  ← 48px margin-top
│                                                          │     40px padding-top
│  PREPARED FOR              PREPARED BY                   │
│  Name                      Name                          │
│  Role, Company             Role, Company                 │
│  email                     email                         │
│  phone                     phone                         │
│                                                          │
│  ──────────────────────────────────────────────────────  │  ← 40px margin-top
│                                                          │     24px padding-top
│  DATE                                      VALIDITY      │
└──────────────────────────────────────────────────────────┘
```

**Spacing Rules:**
- Parties section: `margin-top: 48px` + `padding-top: 40px` from border
- Parties grid gap: `64px` between columns
- Footer section: `margin-top: 40px` + `padding-top: 24px` from border
- Both borders: `1px solid gray-200`

**Required Elements:**
- Company logo (top-left)
- Document type + ID (top-right)
- Project title (centered vertically in main area)
- Project subtitle/description
- Prepared For block (left column)
- Prepared By block (right column)
- Date (bottom-left)
- Validity (bottom-right)

---

# 4. Visual System (Swiss Design)

## Philosophy
- Minimal
- High whitespace
- Grid-based
- Information-first

## Colors
- White background
- Neutral greys
- Accent color usage ≤ 5%

## Typography
- Sans-serif only
- Headings: Inter / Helvetica / IBM Plex Sans
- Body: same family
- Monospace for numbers/tables

## Tables
- Minimal lines only
- No heavy borders
- No zebra rows
- Clean separators

## Spacing
- Consistent vertical rhythm
- Avoid dense blocks

---

# 5. Writing Style Rules (STRICT)

Tone:
- Formal
- Corporate
- Technical

Constraints:
- No marketing fluff
- No invented claims
- Only use provided info
- If missing info → ASK
- Paragraphs: 1–3 max
- Prefer bullet points
- Concise and factual

---

# 6. Technology & Infrastructure (Isolated Page)

Must start on a new page.

Purpose:
Provide a clear, deterministic technical breakdown of the stack, tools, hosting, and cost model.
This section is informational only (no marketing or sales language).

## Layout Rules

- Use compact bullet layout
- No long paragraphs
- Max 6–8 bullets per block
- Use --compact classes
- Must fit within one page
- Do NOT overflow
- Do NOT add diagrams
- No feature descriptions

## Required Blocks (ALL mandatory)

### A. Core Stack

List only technologies actually used.

Default stack:

Frontend:
- React (TypeScript)
- Next.js

Backend:
- Node.js (TypeScript)
- Fastify / Hono / Express

Data:
- PostgreSQL
- ClickHouse
- DuckDB
- Convex (realtime if required)

### B. Tools & Integrations

Examples:
- CI/CD
- Testing
- Monitoring
- Email service
- Payment gateway
- Analytics
- CDN

Rules:
- Names only
- No explanations
- Max 8 items

### C. Hosting & Deployment

Must specify:

Default hosting:
- Railway (for standard projects)

Preferred when scale/complexity demands:
- Amazon Web Services (AWS)

AWS used when:
- Railway is not ideal for requirements
- Project demands scale
- Client preference

Common AWS services:
- EC2 / ECS (compute)
- Lambda (serverless)
- RDS / DynamoDB (database)
- Cognito (auth)
- SNS (SMS)
- SES (email)
- S3 (storage)
- CloudFront (CDN)

Typical usage:
- servers
- database
- storage
- backups
- CDN

Rules:
- bullet points only
- no pricing
- specify which platform based on project needs

### D. Subscription vs Free

Two-column bullet list:

Paid:
- hosting
- cloud storage
- monitoring
- email
- third-party APIs

Free/Open-source:
- frameworks
- databases
- tooling

Rules:
- no costs
- no estimates
- classification only

## Content Constraints (STRICT)

- No marketing text
- No benefits explanation
- No claims like "best", "modern", "fast"
- No pricing
- No effort
- No timelines
- No diagrams
- No extra sections
- Deterministic only

If stack or hosting is missing → FAIL generation.

---

# 7. Currency & Number Formatting

- Indian format
- Example: ₹ 1,20,000
- Rounded to nearest 100
- No discounts
- Currency symbol shown everywhere

---

# 8. Effort & Cost Rules

Effort:
- hours only
- 1 day = 8 hours (reference only)

Cost:
- NEVER auto-calculate
- Use only provided values

Rates:
- different rates allowed per module

---

# 9. Scope of Work (Continuous Section)

Layout:
Table only

Columns:
Module | Features | Effort | Cost

Rules:
- 1–3 modules per logical block
- Do not invent features
- Only include provided items
- Page breaks allowed inside table
- May span unlimited pages

---

# 10. Timeline Rules (Isolated Page)

- Must start on new page
- Parallel phases allowed
- Units provided (default hours)
- Start/end auto-calculated
- Weekends NOT excluded
- Must include:
  - phase list
  - milestones
  - visual Gantt chart

---

# 11. Pricing & Payment (Isolated Page)

Must include:
- pricing summary table
- total cost
- payment schedule
- percentage + ₹ values

Rules:
- must equal 100%
- advance mandatory
- no late penalty

---

# 12. Terms & Conditions (Isolated Page)

- Standard clause library only
- Legally conservative but not strict
- No jurisdiction
- Change request rate inherits hourly rate
- Support/AMC excluded and discussed separately

---

# 13. Appendix (Isolated Page)

Includes:
- glossary (auto + manual)
- alphabetical order
- limited terms
- thank you note
- contact info
- social links
- next steps

---

# 14. About Company Section

## Company Logo

Must include company logo in the about company / company introduction section.

Logo file: `assets/image/logo.png`

Rules:
- Logo placement: left-aligned
- Max width: 120px
- Maintain aspect ratio
- No distortion

## Social Links (mandatory – default)

These are the official company links and must be included.

Format:
Single subtle line (text only), separated by middle dot (·)

LinkedIn · X · Dribbble · Instagram

URLs:

LinkedIn  
https://www.linkedin.com/company/replikatech/

X  
https://x.com/ReplikaTech

Dribbble  
https://dribbble.com/replikatech

Instagram  
https://www.instagram.com/replika.tech/

Styling rules:
- gray-500 color
- text links only
- separated by middle dot (·)
- no icons
- no colors
- no large buttons
- left-aligned (consistent with document alignment)

---

# 15. Preset System

Support reusable presets.

Each preset may define:
- default phases
- default clauses
- default hourly rates
- standard modules

Examples:
- SaaS
- AI/Agent
- Mobile
- Web

---

# 16. Validation Rules (MANDATORY)

Generation must FAIL if:

- missing company/client info
- missing effort or cost
- placeholders detected
- totals mismatch
- payment ≠ 100%
- invalid currency format
- inconsistent timeline
- undefined acronyms
- required isolated page missing

---

# 17. Generation Behavior

Generator must:
- follow section-page mapping strictly
- not hallucinate content
- not assume missing info
- ask when unclear
- auto-hide empty sections
- auto-sum totals for validation only

---

# 18. Defaults

If not provided:

- units: hours
- layout: A4
- style: Swiss minimal
- version: v1.0
- overwrite: true

---

# 19. Non-Goals

Generator must NOT:
- calculate pricing
- invent features
- add marketing text
- compress sections to fit fewer pages
- change pagination rules

---

# End of Specification
