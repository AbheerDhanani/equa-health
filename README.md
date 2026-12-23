# EQUA — Medicine, explained

**A student-built educational prototype exploring medicine affordability, understandable comparison and pharmaceutical transparency.**

[Explore the GitHub Pages demo](https://abheerdhanani.github.io/equa-health/) · [Source code](https://github.com/AbheerDhanani/equa-health)

> **Prototype, not a pharmacy or medical device.** All catalog records are illustrative, product labels and prices are fictional, and no clinical equivalence or product approval has been established. Do not use this project to select, purchase or change medication.

## Why EQUA?

Medicine affordability is only part of the problem. Patients and caregivers also need to understand what information they are comparing, which evidence is actually available, and which questions to take to a healthcare professional.

EQUA explores a transparent patient-facing interface, keeping professional review separate from price and product information. We are an independent student team interested in constructive product feedback and practical technical collaboration.

## What's implemented

| Feature | Status |
| --- | --- |
| Search and category filter | Working static interface with 25 illustrative records |
| Side-by-side cost display | Fictional examples with consistent pack counts; no live prices |
| Interactive evidence card | Explains ingredient, strength, dosage form, route/release, licence and batch fields; unavailable evidence is explicitly marked |
| 3D packaging | Interactive tablet strip and bottle specimens using Three.js; separate from selected record |
| Doctor discussion slip | Printable example summary with questions and unknowns |
| Language option | Draft Hindi toggle for key interface and educational copy; some technical details remain English |
| Education and FAQ | General concepts with source links |

No login, backend, pharmacy purchase, prescription upload, live pharmaceutical database, callback or clinical validation is provided. The catalog retains illustrative ingredient and category examples, not a verified brand-to-product mapping.

## Potential next steps — not implemented

- Deterministic comparison validation for ingredient, strength, route, dosage form and release characteristics.
- Source-linked product evidence and batch documents supplied by authorized partners.
- Structured doctor-discussion summaries integrated with existing professional workflows.
- Accessibility and regional-language usability evaluation.

These are exploratory student research and collaboration opportunities. They require data provenance, professional review and validation before any clinical or production use.

## Run locally

No installation or build is required for the static UI.

```bash
git clone https://github.com/AbheerDhanani/equa-health.git
cd equa-health
python -m http.server 8080
```

Open <http://localhost:8080>. The 3D feature requires internet access to the pinned Three.js CDN and a WebGL-capable browser. The other interactions work independently of WebGL.

## Project structure

```text
index.html    Responsive educational interface
styles.css    Brand styles, accessibility and print styles
app.js        Example data, search, evidence fields, language and slips
pack3d.js     Interactive fictional packaging models (Three.js)
assets/       Original EQUA visual identity
```

## Deployment

The expected static hosting URL is the [GitHub Pages address](https://abheerdhanani.github.io/equa-health/). Changes to a review branch do not update that deployment automatically. Maintainers can publish from Settings → Pages → Deploy from a branch → main / root, then check the deployment status.

## Quality and privacy

- No patient information, prescription or contact form is requested.
- Search input is handled as text, not interpolated into HTML.
- Only the selected language preference is stored locally.
- Three.js is loaded from a third-party CDN; a non-3D evidence card remains available.
- No made-up licences, test certificates, pharmacy addresses or helpline claims are presented as real.
- Medical and Hindi copy require qualified professional review before broader use.

## Educational references

- [CDSCO — Indian drug regulatory authority](https://www.cdsco.gov.in/)
- [FDA — Generic Drug Facts](https://www.fda.gov/drugs/generic-drugs/generic-drug-facts) (US regulatory context, not evidence of Indian product approval).

## Collaboration

We welcome feedback on the prototype and discussions about narrowly scoped student research or engineering work using synthetic or approved non-patient records. Proposed features are not represented as deployed capabilities.

EQUA is independent and does not claim endorsement by any pharmacy, regulator or manufacturer. No output establishes therapeutic equivalence or authorizes a medicine change. Always consult an appropriate healthcare professional.
