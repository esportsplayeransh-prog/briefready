# BriefReady

Deterministic client brief analyzer that parses raw, unstructured project requests into **Confirmed**, **Unclear / Vague**, and **Missing** items, flags vague wording, and generates prioritized clarification questions.

Built by **team wildcats** (Ujjwal Khare & Dhruv) for **Round 2 — The Build**.

## Live Demo
- **App:** https://esportsplayeransh-prog.github.io/briefready/
- **Repository:** https://github.com/esportsplayeransh-prog/briefready

## What It Does
- **Zero-backend, deterministic parsing:** Same input always produces the same structured output directly in the browser.
- **Core Buckets:** Splits pasted briefs into **Confirmed**, **Unclear / Vague**, and **Missing** requirements.
- **Noise & Greeting Filter:** Prevents filler inputs (e.g., `"hi"`, `"hello"`, `"ok"`) from being misclassified as confirmed scope.
- **Vague-Term Flagging:** Detects ambiguous adjectives/terms (e.g., `asap`, `modern`, `scalable`, `user-friendly`) and tags them inline.
- **One-Click Samples:** Includes `Clear`, `Ambiguous`, and `Incomplete` sample briefs for instant verification.
- **Copy Questions:** Exports prioritized clarification questions to the clipboard in one click.

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in any modern browser (or serve it with VS Code Live Server).
3. No build step, API keys, or external dependencies required.

## File Structure
- `index.html` — Layout, sample buttons, input box, and output panels
- `styles.css` — Responsive dark-theme styling
- `parser.js` — Deterministic rule engine (`NOISE_ONLY`, `VAGUE_TERMS`, missing-field checks, question generation)
- `app.js` — UI event handling, sample briefs, rendering, and clipboard copy

## Known Limitations (v1 / Round 2)
- Rule-based regex/keyword matching only (no semantic NLP or multi-turn memory).
- Single-brief mode — does not yet diff updated client replies against earlier briefs.
- No automated regression test runner inside the repo yet.

## Round 3 Commitments
1. **Fixture-Backed Regression & Edge-Case Suite:** Automated test cases covering contradictory requirements, multi-currency/timeline briefs, acronyms, and empty/noisy inputs with a visible pass/fail report.
2. **Diff-Aware Re-Parsing & Client Reply Mode:** Paste an updated client reply to highlight what moved from *Missing/Unclear* to *Confirmed* and export a client-ready checklist.
3. **Rule Confidence & Traceability Inspector:** Per-item provenance showing exactly which sentence or keyword triggered a flag and why.
