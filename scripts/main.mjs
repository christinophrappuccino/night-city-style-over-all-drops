/**
 * Night City: Style Over All - Clothing Drops: offers each drop's content pack (its brands, and any shops, trends or
 * uniforms) to Style Over All, which lists it in GM Config → Config Data → Content packs. The clothes themselves are
 * in this module's Clothing Drops compendium.
 *
 * drops.mjs is written by the main module's `npm run build:drops`; don't edit it by hand.
 */

import DROPS from "./drops.mjs";

const ID = "night-city-style-over-all-drops";

Hooks.once("styleCheckerRegisterPacks", (api) => {
  for (const d of DROPS) {
    api.registerContentPack({
      id: d.id, module: ID, file: d.file, name: d.name, release: d.release, icon: "fa-shirt",
      note: `${d.items} piece${d.items === 1 ? "" : "s"} of clothing in the Clothing Drops compendium. Importing adds ${d.brands.length ? `the brand${d.brands.length === 1 ? "" : "s"} they carry` : "its extras"} to this world. ${d.note}`.trim(),
    });
  }
});
