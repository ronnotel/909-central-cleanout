# 909 Central Cleanout

Household item disposal catalog for **909 Central Ave, Wilmette, IL**, to be cleared before the **January 4, 2027** closing. The sale is **as-is**. Each item or lot will be marked **gift**, **donate**, **sell**, or **haul** (or **convey** for things that stay with the house, **keep** for things the seller moves to storage).

## Photo album

All source photos are in the public Google Photos album:

**[909 Central Cleanout](https://photos.app.goo.gl/79kGnbZpB2TvTss19)**

**37 photos**, no videos. Interior photos (Photo 01–Photo 28) were taken Friday, November 27, 2026, starting about 9:10 AM America/Chicago. Exterior photos (Photo 29–Photo 37) were added Wednesday, December 2, 2026, about 3:44–3:46 PM America/Chicago. Photo numbers in the catalog follow album order. Raw image files are not stored in this repository.

## Contract notes

Per ¶7, these stay with the house and are not disposal lots: planted vegetation, hardscape, storms and screens, the video doorbell, the garage door opener and remotes, light fixtures, and the sump pump.

The seller may remove these excluded items: the sprinkler system, the security system, an outdoor shed, a playset, an attached gas grill, and an invisible fence.

Neighbor telecom drop lines are not cataloged.

## What's in the catalog

| Section | Count | What it covers |
|---|---|---|
| Itemized pieces | **78** | Higher-value, bulky, or distinct decision items (furniture, appliances, electronics, fitness equipment, bikes, ladders, major tools, notable art, and similar) |
| Grouped lots | **32** | Low-value miscellaneous items, grouped by room or category, using a roughly **$25–$50** individual resale/replacement threshold |
| Fixture / conveyance checks | **9** | Installed house features and contract stay/exclusion items listed so conveyance can be confirmed; not assumed to be part of the cleanout |

Built-in cabinets, bookcases, blinds, the water heater, the rear deck and paver patio, planted vegetation, and similar fixtures are called out separately. The wall-mounted TV, the LG washer/dryer, and the rear-deck gas grill are called out because they need an explicit stay-or-remove decision. The Tesla Wall Connector stays with the house (seller decision December 2, 2026) and should be confirmed in writing with attorney Barbara Canning, because ¶7 does not name it.

## Disposition legend

Every row starts as **TBD**. Use one of these values when a decision is made:

| Value | Meaning |
|---|---|
| `gift` | Give to a person |
| `donate` | Give to a charity or reuse organization |
| `sell` | List or sell |
| `haul` | Remove as waste or junk pickup |
| `keep` | Seller keeps and moves to separate storage (for example, wedding china) |
| `convey` | Stays with the house / sale |
| `TBD` | Not yet decided |

## Catalog files

- **[inventory.md](inventory.md)** — full readable catalog: itemized pieces, grouped lots, fixtures, a photo index, and items that need a closer look
- **[inventory.csv](inventory.csv)** — the same rows in a spreadsheet-friendly table
- **[inventory.json](inventory.json)** — structured data for the same catalog

Each entry has `id`, `section`, `name`, `category`, `room`, `description`, `photos`, `disposition`, and `notes`.

## Helper web app

The interactive lot board lives in **[app/](app/)**. Helpers can browse and filter lots, claim assignments, and log disposition + resolution notes. Catalog rows seed from a server-only module (repo `inventory.json` remains the editable source outside the publish folder); day-to-day assignment and status live in the app database. See [app/README.md](app/README.md) and [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md).
