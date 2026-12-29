# FileSure CIN Checker

A responsive, browser-only CIN and LLPIN format checker. It accepts one identifier per line, explains invalid formats, decodes the segments of a structurally valid CIN, and exports results as CSV.

## Run locally

No build step, package installation, API key, or backend is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or run a local static server from this folder:

   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

## Deploy

### GitHub Pages

1. Create a public GitHub repository and push these files.
2. Open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.

### Vercel

Import the public GitHub repository into Vercel. Select **Other** as the framework preset, leave the build command empty, and set the output directory to `.`. Deploy.

## Validation behaviour

- CIN: 21 characters in the structure `L/U + 5 digits + 2-letter state code + 4-digit year + 3-letter type code + 6-digit ROC number`.
- LLPIN: accepts `AAA-1234` and `AAA1234`, normalising the compact form to the hyphenated form.
- Blank lines are ignored. Input is limited to 500 identifiers and 30,000 characters per batch.
- The tool validates structure and decodes embedded information. It does **not** query MCA records and cannot confirm existence, active status, current listing status, or authenticity.
- LLPINs do not encode state, incorporation year, or LLP type.

## Project structure

- `index.html` — page structure and semantic content
- `styles.css` — responsive visual system
- `app.js` — parsing, validation, decoding, result rendering and CSV export
- `RESEARCH.md` — format notes and source references
- `TEST-CASES.md` — manual QA checklist
- `ai-chats/` — add genuine, unedited AI chat exports here before submission

## Important before submission

1. Test the deployed URL on desktop and mobile.
2. Add your genuine AI chat exports to `ai-chats/`; do not fabricate or rewrite chat logs.
3. Record your own 5-minute walkthrough, including one real correction you made after checking AI-generated output.
4. Replace any assumptions or code mappings after checking the authoritative sources linked in `RESEARCH.md`.
