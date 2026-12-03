# Briefing: 909 Central Cleanout web app

This file is a self-contained brief for an external coding agent (Grok Build) that does not have access to prior chat memory. Use only what is written here and the public files in the catalog repository. Do not invent credentials, private contact details, or sale terms that are not in this brief.

## 1. Project context

**Property:** 909 Central Ave, Wilmette, IL.

**Transaction:** The house is being sold **AS-IS**. Closing is **January 4, 2027**. Possession is **at closing**.

**Cleanout obligation:** Leftover household items must be cleared before close, and the house left **broom-clean** (contract ¶23). The work is to decide, for each remaining item or lot, whether it will be **gifted, donated, sold, hauled, kept, or left because it conveys with the house**.

**This app:** A web app for viewing and interacting with the cleanout inventory — browse the catalog, see photos, update disposition status, distinguish items that stay with the house from items that must be cleared, and export the current list.

**Catalog source of truth:** the public GitHub repository

- Repo: https://github.com/ronnotel/909-central-cleanout
- Default branch: `main`
- Human-readable catalog: `inventory.md`
- Structured data (use these in the app): `inventory.json` and `inventory.csv`
- Repo README: `README.md`

Raw photo files are **not** stored in the repository. Photos live in a public Google Photos album (see §3). Do not commit original JPEGs, credentials, or private documents to a public repo or to the deployed app.

**Current catalog size** (as of the December 2, 2026 update, including the Tesla stay decision):

| Section | Count | ID range |
|---|---|---|
| Itemized pieces | 78 | `ITEM-001` … `ITEM-078` |
| Grouped lots | 32 | `LOT-001` … `LOT-032` |
| Fixture / conveyance entries | 9 | `FIXTURE-001` … `FIXTURE-009` |
| Album photos | 37 (0 videos) | Photo 01 … Photo 37 |

Almost every row is still `TBD`. The one decided conveyance item is **FIXTURE-007** (Tesla Wall Connector), marked `convey`.

## 2. Inventory data: files, schemas, and IDs

Prefer **`inventory.json`** as the app’s data source. It includes metadata and the open-decisions list, which the CSV does not. Use **`inventory.csv`** for spreadsheet export and as a fallback table of the same item rows.

### 2.1 `inventory.json` top-level shape

```json
{
  "meta": { "...": "see below" },
  "items": [ { "...item record..." } ],
  "needs_closer_look": [ { "topic": "", "detail": "", "photos": "" } ]
}
```

**`meta`** currently includes:

| Field | Type | Meaning |
|---|---|---|
| `title` | string | Catalog title |
| `property` | string | `909 Central Ave, Wilmette, IL` |
| `purpose` | string | Short purpose statement |
| `album_title` | string | `909 Central Cleanout` |
| `album_url` | string | Public Google Photos short URL |
| `photos_in_album` | number | 37 |
| `videos_in_album` | number | 0 |
| `captions_in_album` | number | 0 |
| `photos_taken` | string | When the album photos were taken (America/Chicago) |
| `threshold` | string | Grouping rule (~$25–$50) |
| `disposition_values` | string[] | Allowed disposition values |
| `counts` | object | `itemized_items`, `grouped_lots`, `fixture_entries`, `photos`, `videos`, plus any dated photo-count notes |
| `contract_notes` | object | As-is sale flag, ¶7 stay list, exclusion list, do-not-list, and recorded seller decisions |

**`needs_closer_look`** is an array of open or ambiguous issues. Each object has:

| Field | Type | Meaning |
|---|---|---|
| `topic` | string | Short title |
| `detail` | string | What is uncertain and what to do |
| `photos` | string | Photo references, same format as item `photos` (may be an empty string) |

This array is **JSON-only**. It is also written in prose in `inventory.md`. It is not a column in the CSV.

### 2.2 Item / lot / fixture record (JSON and CSV)

Every row in `items` (and every data row in `inventory.csv`) has exactly these fields:

| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | Stable unique ID (see formats below) |
| `section` | string | yes | One of: `itemized`, `grouped lot`, `fixture / conveyance` |
| `name` | string | yes | Short display name |
| `category` | string | yes | Category label (see list below) |
| `room` | string | yes | Location / room label (free text, not a fixed enum) |
| `description` | string | yes | What it is, visible condition, and relevant context |
| `photos` | string | yes | Comma-separated photo labels, e.g. `Photo 01, Photo 02, Photo 04` |
| `disposition` | string | yes | Current decision (see values below) |
| `notes` | string | yes | Suggested options, warnings, or decision notes |

**CSV:** header row is:

```text
id,section,name,category,room,description,photos,disposition,notes
```

Standard CSV quoting applies when a field contains commas. The CSV has **no** `meta` and **no** `needs_closer_look` rows.

### 2.3 ID formats

| Kind | Pattern | Example | `section` value |
|---|---|---|---|
| Itemized piece | `ITEM-` + 3-digit number | `ITEM-001`, `ITEM-078` | `itemized` |
| Grouped lot | `LOT-` + 3-digit number | `LOT-001`, `LOT-032` | `grouped lot` |
| Fixture / conveyance | `FIXTURE-` + 3-digit number | `FIXTURE-001`, `FIXTURE-007` | `fixture / conveyance` |

IDs are stable. Do not renumber existing rows. New rows, if the catalog grows, should continue the sequence (`ITEM-079`, `LOT-033`, `FIXTURE-010`, …).

**How lots vs. items vs. fixtures were chosen:** items with an estimated individual resale or replacement value under about **$25–$50** are grouped into lots by room or category. Furniture, appliances, electronics, fitness equipment, instruments, notable art, bikes, ladders, and major tools or yard equipment are itemized even when used condition may limit price. Built-in fixtures and contract stay/exclusion items are listed as `FIXTURE-*` so conveyance can be confirmed; they are not assumed to be disposal lots.

### 2.4 Disposition values

Use only these values (from `meta.disposition_values`):

| Value | Meaning |
|---|---|
| `gift` | Give to a person |
| `donate` | Give to a charity or reuse organization |
| `sell` | List or sell |
| `haul` | Remove as waste or junk pickup |
| `keep` | Seller keeps and moves to separate storage (for example, wedding china) |
| `convey` | Stays with the house / sale |
| `TBD` | Not yet decided (the default for almost every row) |

The app should treat these as the only legal status values. Most rows will start as `TBD`. **FIXTURE-007** is already `convey`. Legacy `keep/conveys` values (if any) migrate to `convey`.

### 2.5 Categories currently in use

`Appliances`, `Decor/Art`, `Electronics`, `Fitness/Sports`, `Furniture`, `Games/Recreation`, `Kitchen/Dining`, `Lighting`, `Music/Instruments`, `Outdoor/Patio`, `Rug/Textiles`, `Storage/Misc`, `Tools/Garage`.

Treat this as an open list: filter on the values present in the data, and allow new categories if later JSON updates add them.

### 2.6 Location (`room`) field

`room` is free text, not a controlled vocabulary. Values range from broad (`Living room`, `Garage`) to specific (`Garage wall`, `Under the rear deck`). For filters, a useful approach is to group by a normalized area (for example, anything starting with “Garage”, “Living room”, “Basement”, “Upstairs”, “Rear”, “Backyard”, “Kitchen”, “Dining”, “Laundry”, “Sunroom”, “Office”, “Pantry”, “Hall”, “Linen”, “Side yard”). Do not invent a rigid room taxonomy that drops unusual locations.

### 2.7 Example records

Itemized piece:

```json
{
  "id": "ITEM-001",
  "section": "itemized",
  "name": "Cream L-shaped sectional sofa",
  "category": "Furniture",
  "room": "Living room",
  "description": "Large beige/cream upholstered L-sectional, multiple seat and back cushions, dark tapered legs. Appears clean and in good used condition.",
  "photos": "Photo 01, Photo 02, Photo 04",
  "disposition": "TBD",
  "notes": "Bulky; likely sell (Marketplace/estate) or donate. Needs movers or a furniture charity pickup."
}
```

Grouped lot:

```json
{
  "id": "LOT-001",
  "section": "grouped lot",
  "name": "Living-room textiles and small tabletop items",
  "category": "Rug/Textiles",
  "room": "Living room",
  "description": "Navy throw blanket, round blue pillow, striped beige throw, books and a boxed game on the coffee table, tissue boxes, and a black bag/case left on one accent chair.",
  "photos": "Photo 01, Photo 04",
  "disposition": "TBD",
  "notes": "Mostly donate or discard. Check the black bag before hauling — it may hold something of value. Throws/pillows can go with the sofa if it is donated as a set."
}
```

Fixture that already conveys (seller decision recorded):

```json
{
  "id": "FIXTURE-007",
  "section": "fixture / conveyance",
  "name": "Tesla Wall Connector (hardwired in the garage)",
  "category": "Electronics",
  "room": "Garage wall",
  "description": "White Tesla Wall Connector EV charger, hardwired with conduit and a junction box, showing a green status light (powered) at the time of the photo. A UniFi access point is mounted beside it but is listed separately as removable equipment (ITEM-078). Seller decision December 2, 2026: this charger stays with the house and is not a disposal item.",
  "photos": "Photo 29, Photo 32",
  "disposition": "convey",
  "notes": "Seller decision December 2, 2026: the Tesla Wall Connector stays with the house (conveys) and is not for disposal. Because ¶7 does not name EV chargers, this should be confirmed in writing with attorney Barbara Canning. One hardwired unit was photographed in the garage; the same stay decision applies to the Tesla Wall Connector(s) at the property."
}
```

## 3. Photos

**Album:** [909 Central Cleanout](https://photos.app.goo.gl/79kGnbZpB2TvTss19)

- Public shared album, 37 still photos, no videos, no captions.
- **Photo 01–Photo 28:** interior, Friday, November 27, 2026, starting about 9:10 AM America/Chicago.
- **Photo 29–Photo 37:** exterior (garage, patio, deck, yard), Wednesday, December 2, 2026, about 3:44–3:46 PM America/Chicago.

**Mapping rule:** the `photos` field is a comma-separated list of labels in album order, always written as `Photo` + space + two-digit number (`Photo 01`, not `photo_01.jpg` and not `1`). Parse on `, ` and strip whitespace. One photo can appear on many rows (a room shot shows several items). One item can list several photos (different angles).

A photo index with “what it shows” and catalog IDs is in `inventory.md`. Summary:

| Photos | Area |
|---|---|
| 01–04 | Living room, front closet, air purifier, bookcases, fireplace, TV |
| 05–06 | Dining room |
| 07 | Sunroom |
| 08–09 | Office / family room and view toward the deck |
| 10–12 | Kitchen, pantry, laundry (LG washer and dryer) |
| 13–17 | Basement rec room, closet, bath, utility room |
| 18–28 | Upstairs bedrooms, baths, den, linen closet |
| 29–32 | Garage (bikes, tools, Tesla charger, mower) |
| 33 | Backyard paver patio |
| 34 | Rear deck, grill, back walk |
| 35 | Under the rear deck |
| 36 | Under the porch stairs |
| 37 | Side foundation, aluminum ladder |

**Implementing a photo view:** the public repo does **not** contain the JPEG files, by design. Do not scrape private Google accounts or require a Google login for basic use. Practical options, in order of preference:

1. Link each item to the public album and show the photo numbers clearly.
2. If you host images, use only copies of these **public album** photos, stored as app static assets (not committed secrets). Name them in album order (`photo-01.jpg` … `photo-37.jpg` is fine **in the app**, but do not add them to `ronnotel/909-central-cleanout` unless asked).
3. If an image cannot be loaded, fall back to the album link and the photo number. Never block the catalog on a failed image fetch.

A person is visible in the reflection in Photo 20. That person is not an inventory item. Do not label or identify people in the photos.

## 4. Conveyance rules (contract)

The sale is **AS-IS**. Use these rules in the UI so users do not accidentally put stay-with-the-house items on a haul/donate list.

### 4.1 ¶7 — stays with the house (not disposal lots)

These convey and must not be treated as gift/donate/sell/haul lots:

- Planted vegetation
- Hardscape (including the rear wood deck, stairs, lattice, paver patio, built-in masonry fire pit, raised garden beds, fences, and walks, as photographed)
- Storms and screens
- Video doorbell
- Garage door opener and remotes
- Light fixtures (including eave/porch lights; hanging string lights should be treated carefully and confirmed)
- Sump pump

These remain conveying even when they are not the subject of a particular photo.

Corresponding catalog rows are primarily `FIXTURE-001` through `FIXTURE-006` and `FIXTURE-008`. Built-in cabinets, bookcases, blinds, vanities, and the water heater are also treated as house features.

### 4.2 Exclusions — the seller may remove these

These are **not** automatic stay-with-the-house items. If they exist, they need a disposition (take, sell, haul, or a later decision to leave them):

- Sprinkler system
- Security system
- Outdoor shed
- Playset
- Attached gas grill — photographed on the rear deck as **ITEM-077**
- Invisible fence

An outdoor shed and a playset were **not visible** in the December 2 exterior photos; if they exist elsewhere on the property, they still need a disposition. A thin blue line under the porch (**FIXTURE-009**) may be sprinkler or invisible-fence wiring; confirm before cutting. **Do not list or disturb neighbor telecom drop lines.**

### 4.3 Tesla Wall Connector — decided December 2, 2026

Ron decided on **December 2, 2026** that **Tesla Wall Connector(s) stay with the house**. They convey and are **not for disposal**.

- Catalog row: **FIXTURE-007**, disposition `convey`.
- One hardwired unit was photographed in the garage (Photo 29, Photo 32), powered (green light) at the time of the photo.
- Because ¶7 does **not** name EV chargers, this should still be **confirmed in writing with attorney Barbara Canning**. That is a documentation follow-up, not an open stay-or-remove decision.
- The UniFi access point next to the charger (**ITEM-078**) is **separate**: it is removable network equipment and should be taken or factory-reset. It does not stay just because the charger stays.

Do not put FIXTURE-007 in an “open decisions” or “needs stay-or-remove” list.

### 4.4 Related items that are still open (not the Tesla charger)

These still need an explicit stay-or-remove (or leave-vs-take) decision:

- Wall-mounted TV — `ITEM-010`
- LG front-load washer and dryer — `ITEM-028`, `ITEM-029` (this is an LG pair, not Maytag)
- Built-in dishwasher — `FIXTURE-004` (typically conveys)
- Built-in gas cooktop — `FIXTURE-005` (typically conveys)
- Through-wall HVAC unit in the office/family room — `FIXTURE-003` (likely conveys)
- Dining chandelier — `FIXTURE-001` (likely conveys)
- Ceiling fans — `FIXTURE-002` (likely conveys)
- Rear-deck gas grill — `ITEM-077` (contract exclusion; seller may remove)

## 5. Open decisions list

Use `needs_closer_look` in `inventory.json` as the live list (20 entries after the Tesla decision was removed). Present these in the app as a checklist or “needs attention” view, with photo links. Current topics:

1. **Conveyance of major appliances and the living-room TV** (Photo 04, 10, 12) — TV, LG washer/dryer, dishwasher, gas cooktop, through-wall HVAC, chandelier, ceiling fans.
2. **Guitar or other instrument in the hard case** (Photo 24) — `ITEM-052` was not opened.
3. **Canon box and camera bag** (Photo 24) — contents of `LOT-018` not visible.
4. **Rear-deck patio set first seen through glass** (Photo 09) — later clarified in Photo 34; chair count and condition can still be checked on site. This is `ITEM-026`, distinct from the backyard paver-patio set `ITEM-075`.
5. **Object behind the Schwinn elliptical** (Photo 13) — possible fan, heater, speaker, or cover.
6. **Possible second vacuum in the basement rec room** (Photo 14).
7. **Front-closet stick vacuum and black stand** (Photo 03).
8. **Computer under the standing desk** (Photo 21) — possible PC or dock under `ITEM-045`.
9. **Closed drawers, bins, and cardboard boxes** (Photo 04, 08, 09, 15, 24, 27) — hidden contents need an on-site pass.
10. **Board game with “USA” on the lid** (Photo 13) — part of `ITEM-034`.
11. **Wood-framed basement bathroom mirror** (Photo 16) — fixture vs. removable.
12. **Hall rug extent and mattress conditions** (Photo 18, 25, 28).
13. **Possible third bicycle in the garage** (Photo 29) — `ITEM-067`.
14. **Blue line under the porch** (Photo 36) — possible sprinkler or invisible-fence wiring; do not disturb neighbor telecom drops.
15. **White wood garage shelves** (Photo 32) — may be built-in; contents do not convey.
16. **Outdoor shed and playset not in the new photos** — contract exclusions; disposition still needed if they exist.
17. **Snowblower battery and exact model** (Photo 29, 30) — `ITEM-071`.
18. **Yellow air compressor brand** (Photo 30) — `ITEM-070`.
19. **Gas grill hookup** (Photo 34) — tank vs. hard line before disconnecting `ITEM-077`.
20. **Second Adirondack chair** (Photo 33) — part of `ITEM-075`.

## 6. Suggested app features

Build a clean, practical tool for deciding and tracking the cleanout — not a marketing site.

1. **Browse the catalog** with cards or a table of all `ITEM-*`, `LOT-*`, and `FIXTURE-*` rows. Show ID, name, section, category, room, disposition, and a short description.
2. **Filter and search** by:
   - section (item / lot / fixture)
   - disposition (`TBD`, `gift`, `donate`, `sell`, `haul`, `keep`, `convey`)
   - category
   - location / room (with sensible grouping)
   - free-text search over name, description, notes, and ID
3. **Photo view:** for each row, show or link the referenced album photos; allow opening a photo and seeing which other lots appear in it.
4. **Status updates:** let a user change `disposition` (and optionally append a short note). Validate against the allowed values. Make it obvious that `TBD` is unresolved. Consider a simple “mark as decided” workflow and a progress count (e.g. 1 of 119 rows decided).
5. **A clear “stays with the house” section:** list ¶7 conveyances and `convey` rows (especially FIXTURE-007) separately from the disposal list, so they cannot be mixed into a haul plan by accident. Call out exclusions the seller may still remove (grill, possible sprinkler/invisible fence, shed, playset, security system).
6. **Open decisions view:** render `needs_closer_look` with photo references.
7. **Export:** download the current data as CSV and JSON using the same field names as the source files, so Move Bot can merge updates back into the catalog repo. A printable broom-clean checklist (disposal items only, fixtures excluded) would also be useful.

Do not build login, payments, or buyer-facing offer features. Do not display or store credentials, alarm codes, Wi-Fi passwords, phone numbers, email addresses, buyer names, or the sale price. The attorney’s name (Barbara Canning) may appear in the Tesla confirmation note already in the catalog; do not add her email or phone.

## 7. Data-update workflow

**Move Bot keeps `inventory.json` (and the matching CSV and Markdown) current in `ronnotel/909-central-cleanout`.** That repo is the source of truth.

Suggested workflow:

1. The app should **load `inventory.json` from the public repo** (for example the raw file on `main`) or from a vendored copy that is refreshed when the repo changes. Do not fork a one-off schema.
2. When Ron or Move Bot updates lots, photos, or official dispositions in the catalog repo, the app should pick up the new JSON (rebuild, fetch-on-load, or a documented refresh).
3. If the app itself records status changes, treat those as a **working layer** until they are written back. Export a JSON/CSV patch or a full file in the same schema, and leave it for Move Bot to commit to `ronnotel/909-central-cleanout`. Do not invent a private backend that becomes a second source of truth.
4. Preserve IDs. Do not renumber. New items should continue the existing ID sequences.
5. Keep fixtures and `convey` / `keep` decisions (including the Tesla charger as `convey`) intact unless a later official catalog update changes them.

## 8. Hosting

**Cloudflare Pages** is available for this app.

- **Hostname:** `909cleanout.baakkonen.org`
- **Zone:** `baakkonen.org`

A static or Jamstack front end is a good fit (the catalog is a JSON file plus UI). Do not put secrets in the client. If DNS or Pages project access is required, ask; do not guess account IDs, API tokens, or registrar settings.

## 9. Privacy and public-repo rules

This catalog repo is **public**, and the deployed app will be public.

**Do not include, scrape, or display:**

- Credentials, passwords, or account logins
- Alarm codes, door codes, or Wi-Fi keys
- Phone numbers or email addresses
- Buyer names
- The sale price
- Private financial, legal, or personal-contact documents

Safe to use: the property address, the public album, the inventory files, contract ¶7 / ¶23 rules as summarized here, the Tesla stay decision, and the attorney’s name already in the catalog notes.

Do not identify people who appear incidentally in photos. Do not catalog neighbor telecom drops. Do not add raw photo binaries to `ronnotel/909-central-cleanout` unless explicitly asked.

## 10. Pointers for implementation

- Start from `https://github.com/ronnotel/909-central-cleanout` (`inventory.json` on `main`).
- Time zone for display of photo dates: **America/Chicago**.
- Closing deadline to show in the UI: **January 4, 2027**, with possession at closing and a broom-clean standard.
- If anything in the live JSON disagrees with a count in this brief, **trust the live JSON** — Move Bot may have updated the catalog after this file was written.
