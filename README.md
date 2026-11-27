# 909 Central Cleanout

Household item disposal catalog for **909 Central Ave, Wilmette, IL**, to be cleared before the **January 4, 2027** closing. Each item or lot will be marked **gift**, **donate**, **sell**, or **haul** (or **keep/conveys** for things that may stay with the house).

## Photo album

All source photos are in the public Google Photos album:

**[909 Central Cleanout](https://photos.app.goo.gl/79kGnbZpB2TvTss19)**

28 photos, no videos, taken Friday, November 27, 2026, starting about 9:10 AM America/Chicago. Photo numbers in the catalog (for example, Photo 01) follow album order. Raw image files are not stored in this repository.

## What's in the catalog

| Section | Count | What it covers |
|---|---|---|
| Itemized pieces | **64** | Higher-value, bulky, or distinct decision items (furniture, appliances, electronics, fitness equipment, notable art, and similar) |
| Grouped lots | **22** | Low-value miscellaneous items, grouped by room or category, using a roughly **$25–$50** individual resale/replacement threshold |
| Fixture / conveyance checks | **6** | Installed house features listed so conveyance can be confirmed; not assumed to be part of the cleanout |

Built-in cabinets, bookcases, blinds, the water heater, and similar fixtures are called out separately. The wall-mounted TV and the LG washer/dryer are itemized because they are the most likely appliances to be treated as removable personal property.

## Disposition legend

Every row starts as **TBD**. Use one of these values when a decision is made:

| Value | Meaning |
|---|---|
| `gift` | Give to a person |
| `donate` | Give to a charity or reuse organization |
| `sell` | List or sell |
| `haul` | Remove as waste or junk pickup |
| `keep/conveys` | Keep, take to the new home, or leave because it conveys with the house |
| `TBD` | Not yet decided |

## Catalog files

- **[inventory.md](inventory.md)** — full readable catalog: itemized pieces, grouped lots, fixtures, a photo index, and items that need a closer look
- **[inventory.csv](inventory.csv)** — the same rows in a spreadsheet-friendly table
- **[inventory.json](inventory.json)** — structured data for the same catalog

Each entry has `id`, `section`, `name`, `category`, `room`, `description`, `photos`, `disposition`, and `notes`.
