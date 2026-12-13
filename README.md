# Night City: Style Over All - Clothing Drops

New clothing and brands for [Night City: Style Over All](https://github.com/christinophrappuccino/night-city-style-over-all),
released in drops, so you don't have to make every piece yourself.

- A **Clothing Drops** compendium with a folder per drop. Each piece is a normal Cyberpunk RED clothing item with its
  Style Over All data filled in and an icon in its own colours. Drag it onto a sheet or stock it in a shop.
- A **Clothing Drop Tables** compendium with a roll table per drop, each result pointing at the real piece: for
  restocks, loot or any shop module.
- To stock a Cyberpunk RED shop with a drop: in Style Over All's GM Config → Clothing → Shops, make a shop whose
  *Items from* includes Clothing Drops (and, if you like, only the drop's brand), then press *Stock a Cyberpunk RED shop*.
- Each drop's **brands** are offered in GM Config → Config Data → Content packs. Import them so the clothes read with
  their brand; **Update** appears when a newer release of a drop ships.

Needs Night City: Style Over All 0.2.0 or later. Works on Foundry v12 (Cyberpunk RED 0.92) and v13 (Cyberpunk RED 0.93).

## Drops

| Drop | Release | Pieces | Brand |
|---|---|---|---|
| Night City Basics | 1.0.0 | 135 (12 per style, accessories included, plus 15 band tees) | Kettle & Co., Bin Nine, Halfshift, and no-name gear; 7 shop recipes |
| Hollow Saint: First Mass | 1.0.0 | 5 | Hollow Saint |
| Night City Merch: The Rockerboy Index | 1.0.0 | 148 band tees, one per act in R. Talsorian's free Rockerboy Index (names and genres only; fan content, never in a paid release) | Rockerboy Merch Stand recipe |

## Making a drop

Each drop is one file in `drops-src/` (the format is described in Style Over All's `tools/drops/drop-lib.mjs`, and
`drops-src/hollow-saint-01.json` is a full example). Keep this repository checked out beside Style Over All in
`Data/modules`, then in Style Over All run:

```
npm run build:drops            # check every drop and build this module (compendium, icons, content packs)
npm run build:drops -- --check # check only
```

Close Foundry before building: its compendium can't be replaced while it's open. Never rename an item's `key` once a
drop is released; the compendium id comes from it. Bump the drop's `release` when you change it.

Release by tagging `vX.Y.Z`: GitHub Actions checks out Style Over All, builds the drops, and attaches `module.json`
and `module.zip`. The repository variable `NCSOA_REF` picks the Style Over All branch to build with (default `main`).

## Licence and fan content

The code is MIT, as Style Over All. The clothing, brand names and text are original work. Cyberpunk RED and its
setting belong to R. Talsorian Games; this is unofficial fan content.
