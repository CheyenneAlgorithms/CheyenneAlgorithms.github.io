# Space data catalog

Plain data files, one per category, shared by the Compendium pages on this
site and by the Fascinator Orbital Lab app. Add or fix a fact here once and
both pick it up the next time they are built.

| File | What's in it | Items |
| --- | --- | --- |
| `space-telescopes.json` | Telescopes that observe from space, past and present | 23 |
| `ground-telescopes.json` | The biggest telescopes and detectors on the ground, every kind, plus historic landmarks | 31 |

Planned: ground stations (DSN, ESTRACK…), Moon and Mars
landing sites, interplanetary missions.

## Shape of every file

```json
{
  "schemaVersion": 1,
  "category": "space-telescopes",
  "title": "Space telescopes",
  "description": "One line about the category.",
  "labels": { "status": { "active": "Active" } },
  "items": [ { } ]
}
```

`labels` gives the display name for each code used in the items (status,
band, location kind…), so the app and the site show the same words.

## Fields every item has

| Field | Example | Notes |
| --- | --- | --- |
| `id` | `"hubble"` | Lowercase, never changes. Used in page names and links. |
| `name` | `"Hubble"` | Short display name. |
| `fullName` | `"Hubble Space Telescope"` | |
| `agencies` | `["nasa", "esa"]` | Agency ids, as in the Compendium's agency pages. |
| `status` | `"active"` | A key from `labels.status`. |
| `dates` | `{"launch": "1990-04-24", "end": null}` | `YYYY-MM-DD`, UTC. Other categories use their own keys (`opened`, `landed`…). |
| `location` | `{"kind": "earthOrbit", …}` | Where it is. `kind` is a key from `labels["location.kind"]`. |
| `sources` | `[{"title": "Mission page", "url": "https://…"}]` | The first is the main page. Every fact should be traceable to one. |
| `checked` | `"2026-12-17"` | When the facts were last checked against the sources. |

### Location kinds (planned across categories)

- In orbit: `{"kind": "earthOrbit", "orbit": "text", "altitudeKm": 480}`, also
  `sunEarthL2`, `sunOrbit`.
- On the ground: `{"kind": "ground", "latDeg": 35.43, "lonDeg": -116.89, "elevationM": 1000, "place": "Goldstone, California"}`.
- On another world: `{"kind": "surface", "body": "moon", "latDeg": 0.674, "lonDeg": 23.473}`.

Latitudes are degrees north, longitudes degrees east (west is negative).

## Space telescopes: extra fields

`website` (`{"title", "url"}`, required: the mission's own official or archive site), `agenciesText` (display line), `band` (key from `labels.band`), `wavelengths`,
`aperture`, `highlight`, `whyThere`, `stationKeeping` (paragraphs separated
by a blank line, `**bold**` allowed).

## Ground telescopes: extra fields

`historic` (true for landmarks where history was made), `website` (`{"title", "url"}`: the telescope's own official site, required unless historic with no site,
shown at the top of the web page and the app card; the facts still come from
`sources`), `operatorText`, `country`, `type` (key from `labels.type`),
`sizeM`, `sizeText`, `wavelengths`, `highlight`, `whyThere`, `fate`.
`location.site` groups telescopes that share a mountain or plateau
(key from `labels.location.site`).

## Rules

- Facts come from the agency or mission's own pages (NASA, ESA, JAXA, STScI…),
  or Wikipedia where noted. Never from memory.
- Plain language: short sentences, no jargon without a quick explanation.
- When a fact changes, update it, add the source, and set `checked`.
