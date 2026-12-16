# Mlimani City — Digital Twin

An interactive browser-based 3D reconstruction prototype of Mlimani City, Dar es Salaam, Tanzania.

## Run locally

```bash
npm install
npm run dev
```

## Current prototype

- React + Vite application
- Three.js scene via React Three Fiber
- Orbit camera controls (drag to orbit, scroll to zoom)
- Clickable mall, conference centre and six office-park building markers
- Searchable directory and destination selection
- Cinematic entry screen

## Accuracy note

This is an early **reconstruction prototype**, not a surveyed or architect-certified digital twin. Building masses, site circulation, parking and landscaping are indicative placeholders. Do not interpret their dimensions, positions or internal layouts as verified site data.

The mall, office park and conference centre are represented as separate parts of the commercial complex. Residential villas and private residential areas are intentionally excluded.

## Next development priorities

1. Collect and trace official floor plans and site plans.
2. Replace indicative building footprints and facade geometry with measured references.
3. Add verified tenant and venue data to the directory.
4. Add interior navigation and floor-level exploration.
5. Add evidence notes for every reconstructed architectural feature.
