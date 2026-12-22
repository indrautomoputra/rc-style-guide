# Contributing icons

These rules apply to new icons in this guide. Every new icon is drawn in [`build-icons.mjs`](build-icons.mjs), and that script writes the SVG file to `icon/ui/` (interface) or `icon/pmi/` (services). Colours and stroke width are filled in by the script, so you only write the shape.

## Before drawing

1. Search the "All icons" section of `demo.html` first. Do not make a new icon if a fitting one already exists.
2. Choose the type:

| Type | For | Object in `build-icons.mjs` |
|---|---|---|
| **Service** | Humanitarian topics, shown at 40px and up | `pmi` |
| **Interface** | Buttons, menus, status, DevOps, shown at 18–32px | `ui` |

## Size and colour

| | Service | Interface |
|---|---|---|
| Canvas (`viewBox`) | `0 0 500 500` | `0 0 24 24` |
| Stroke width | `16` | `2` |
| Drawing area | 40–460, outermost 20–480 | 2–22, outermost 1–23 |
| Main colour | Navy `#011E41`, for strokes | `currentColor`, follows the text colour |
| Second colour | Red `#F5333F`, for fills and accents | None |
| Versions made by the script | `colour`, `black` `#000000`, `white` `#FFFFFF` | One file |
| Stroke joins | Sharp | Round |
| Stroke caps | Flat | Flat |

- Do not use other colours, gradients, shadows, transparency, text (`<text>`), bitmap images, or `<style>`.
- Do not change the stroke width to make details fit. Reduce the detail instead. The only exception is shapes that are solid by nature, such as `media/pause`.

## Using the second colour

A service icon has at most three parts:

| Part | Required | Contents | In the `colour` version | In the `black` and `white` versions |
|---|---|---|---|---|
| `garis` | Yes | Main shape | Navy strokes | Black or white strokes |
| `merah` | No | Fills without an outline | Red fill | **Left out** |
| `aksen` | No | Emphasis strokes: signals, motion, smoke | Red strokes | Black or white strokes |

- Fill in at least one of `merah` or `aksen`, so the `colour` version keeps two colours.
- `merah` copies one shape from `garis`, shifted 15–20 to the right and 15–20 down. One or two fills are enough, not the whole drawing.
- The icon must still read without `merah`, because that fill disappears in the single-colour versions.

## Shape

- One icon for one idea. Use an object people recognise straight away, seen from the front or side.
- Match the other icons in its category. Reuse the existing helpers: `orang`, `ombak`, `tetes`, `hati`, `roda`, `paket`, `karung`, and so on.
- Service icons must read at 40px, interface icons at 18px.
- Draw it yourself; do not trace icons whose licence does not allow it. If you used a reference, name the source in the pull request.

## Protected emblems

- Do not draw the red cross, red crescent, red crystal, or the PMI, IFRC, and ICRC logos. Those emblems are protected by law.
- For medical topics use another object, such as a stethoscope, a heart, or a blood drop. If you must use a plus sign, put it in `garis`, not in `merah` or `aksen`.

## Names

- In English, written as `category/name`. Use a category that already exists in [`icon/`](icon).
- Services: capital first letter, words separated by `-`, for example `disasters/Flash-flood`. The `PMI-icons-` prefix is added by the script. Do not use the `IFRC-icons-` prefix, because it marks official IFRC icons.
- Interface: lower case and ending in `-line`, for example `devops/server-line`.
- Only plain letters, digits, `-`, and `_`.

## Examples

A service icon, in the `pmi` object:

```js
'disasters/Flash-flood': { merah: '<rect x="200" y="260" width="190" height="50" rx="25"/>', garis: p('M45 250 165 80l75 105 55-65 160 130M240 185l-25 45M250 245l-25-40M300 245l30-35') + '<rect x="180" y="245" width="190" height="50" rx="25"/>' + ombak(50, 340, 10) + ombak(50, 390, 10) + ombak(50, 440, 10) },
```

An interface icon, in the `ui` object:

```js
'devops/server-line': p('M3 3h18v7H3V3ZM3 14h18v7H3v-7ZM6 6.5h3M6 17.5h3'),
```

`p(d)` makes a `<path>`, `c(x, y, r)` makes a `<circle>`, and `r(x, y, width, height)` makes a `<rect>`.

## Submitting

1. Add the drawing to `build-icons.mjs`. Do not edit the SVG file directly, because it will be overwritten.
2. Add its Indonesian name to [`nama-ikon-id.json`](nama-ikon-id.json): the `utuh` section for service icons (required, the build fails without it), the `kata` section for new words in interface icon names. Also add the name to one of the lists in the `topik` section (for example `darah`, `pp`, `bantuan`); service icons in no list show under the Other topic, interface icons under the Interface topic. Interface icons may also be added to a topic list, for example social media icons in `komunikasi`.
3. Run `node build-icons.mjs`, then `node build-demo.mjs`.
4. Open `demo.html` and find your icon in "All icons".
5. If the icon stands for a PMI service, add it to the mapping table in [`02-komponen.en.md`](02-komponen.en.md#24-icons-how-to-use) section 24, then run `node build-demo.mjs` again.
6. Send a pull request containing `build-icons.mjs`, `nama-ikon-id.json`, the new SVGs, and `demo.html`. Include a screenshot of the icon.

## Checklist

- [ ] No other icon has the same meaning.
- [ ] Canvas, drawing area, and stroke width match the table.
- [ ] No colours outside the table.
- [ ] The single-colour version still reads without the red fill.
- [ ] Readable at 40px (service) or 18px (interface), in light and dark mode.
- [ ] Does not contain or resemble a protected emblem.
- [ ] Both scripts run without errors, and only the related files change.
