# Pathogen Universe

An illustrated, source-linked microbiology atlas organised into galaxies and clinical constellations.

Live site: https://marcodsmit.github.io/pathogen-universe/

## Development

Use Node.js 22 and Python 3.12 or later.

```sh
npm ci
npm run dev
```

## Validation and deployment

```sh
npm run validate-data
npm run validate-curation
npm run build
```

Pushing to `main` runs these checks and deploys `dist` to GitHub Pages. The Vite base path is `/pathogen-universe/`.

## Evidence and review

This repository contains the application and its current curated data. Raw Sanford captures, downloaded full texts, and the evidence review workspace remain outside this public repository. Source identifiers and references remain attached to the published data; local XML paths are represented by filenames.

Clinical content remains subject to human appraisal and approval. Deployment does not approve pending claims. The atlas is an educational research project and does not replace clinical judgement or current prescribing guidance.

## Visual navigation

The original illustrated galaxies and orbital systems are restored. Art Deco facets give the central stars and organism planets a consistent treatment, while their positions follow orbits rather than a grid. The earlier cluster illustrations remain provisional pending selection of a new cluster design.

The reference panel fills the viewport on desktop, with a persistent header and a separately scrolling body. Smaller screens use a bottom sheet. Clinical records and approval status are unchanged by visual changes.

## Stellar associations
Genus maps now use stable, irregular star positions along a sweeping stream. Full labels and keyboard focus targets have collision clearance; larger maps grow vertically and smaller screens can scroll the chart horizontally. Star size and shadow suggest artistic depth. Original galaxy illustrations and species orbits remain intact. Background imagery and usage provenance are recorded in public/images/WEBB-CREDITS.md.
