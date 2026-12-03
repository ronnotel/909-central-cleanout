import "server-only";

import type { InventoryFile } from "./types";

/** Server-only catalog seed. Do not put this in public/ or a static data path. */
const catalogSeed: InventoryFile = {
  "meta": {
    "title": "909 Central Ave — Cleanout inventory",
    "property": "909 Central Ave, Wilmette, IL",
    "purpose": "Catalog of remaining household items to gift, donate, sell, or haul before the January 4, 2027 closing.",
    "album_title": "909 Central Cleanout",
    "album_url": "https://photos.app.goo.gl/79kGnbZpB2TvTss19",
    "photos_in_album": 37,
    "videos_in_album": 0,
    "captions_in_album": 0,
    "photos_taken": "Interior photos: Friday, November 27, 2026, starting about 9:10 AM America/Chicago. Exterior photos (Photo 29–Photo 37): Wednesday, December 2, 2026, about 3:44–3:46 PM America/Chicago.",
    "threshold": "Items with an estimated individual resale or replacement value under about $25–$50 are grouped into lots by room or category. Furniture, appliances, electronics, fitness equipment, instruments, notable art or decor, bikes, ladders, and major tools or yard equipment are itemized even when used condition may limit price. Built-in fixtures and items that stay under the as-is contract (¶7) are listed in a separate section so conveyance can be confirmed; they are not assumed to be part of the cleanout. Contract exclusions the seller may remove (sprinkler system, security system, outdoor shed, playset, attached gas grill, and invisible fence) are itemized or flagged when visible; they are not treated as automatic stay-with-the-house items.",
    "disposition_values": [
      "gift",
      "donate",
      "sell",
      "haul",
      "keep/conveys",
      "TBD"
    ],
    "counts": {
      "itemized_items": 78,
      "grouped_lots": 32,
      "fixture_entries": 9,
      "photos": 37,
      "videos": 0,
      "new_exterior_photos_2026-12-02": 9
    },
    "contract_notes": {
      "sale": "As-is",
      "paragraph_7_stays_with_house": [
        "planted vegetation",
        "hardscape",
        "storms and screens",
        "video doorbell",
        "garage door opener and remotes",
        "light fixtures",
        "sump pump"
      ],
      "exclusions_seller_may_remove": [
        "sprinkler system",
        "security system",
        "outdoor shed",
        "playset",
        "attached gas grill",
        "invisible fence"
      ],
      "do_not_list": [
        "neighbor telecom drop lines"
      ],
      "seller_decisions": [
        {
          "date": "2026-12-02",
          "item": "Tesla Wall Connector(s)",
          "decision": "stays with the house (conveys); not for disposal",
          "note": "Confirm in writing with attorney Barbara Canning, because ¶7 does not name EV chargers.",
          "catalog_id": "FIXTURE-007"
        }
      ]
    }
  },
  "items": [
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
    },
    {
      "id": "ITEM-002",
      "section": "itemized",
      "name": "Dark-wood slat-back accent chair",
      "category": "Furniture",
      "room": "Living room",
      "description": "Dark-stained wood armchair with vertical slat back and blue-and-cream patterned upholstery. Black bag resting on it in photos. Good used condition.",
      "photos": "Photo 01, Photo 04",
      "disposition": "TBD",
      "notes": "Pairs visually with ITEM-003 but is a different silhouette. Sell or donate as a pair if possible."
    },
    {
      "id": "ITEM-003",
      "section": "itemized",
      "name": "Dark-wood armless accent chair",
      "category": "Furniture",
      "room": "Living room",
      "description": "Matching dark-wood frame and blue-and-cream patterned upholstery, armless lounge style, lower profile than the slat-back chair. Good used condition.",
      "photos": "Photo 01, Photo 04",
      "disposition": "TBD",
      "notes": "Sell or donate with ITEM-002 as a pair."
    },
    {
      "id": "ITEM-004",
      "section": "itemized",
      "name": "Glass-top coffee table with sculptural wood base",
      "category": "Furniture",
      "room": "Living room",
      "description": "Oval/oblong glass top on a mid-century-style sculpted wood pedestal base (Noguchi-adjacent look). Books/game on top in photos. Appears in good condition.",
      "photos": "Photo 01, Photo 04",
      "disposition": "TBD",
      "notes": "Likely sellable. Glass top needs careful packing or a specialized donation/sale."
    },
    {
      "id": "ITEM-005",
      "section": "itemized",
      "name": "Round dark-wood pedestal table",
      "category": "Furniture",
      "room": "Living room",
      "description": "Circular dark-stained wood table on a flared pedestal base, smaller than the glass coffee table, near the front windows. A couple of small objects on top.",
      "photos": "Photo 02",
      "disposition": "TBD",
      "notes": "Sell or donate. Distinct from the glass coffee table; do not treat as the same piece."
    },
    {
      "id": "ITEM-006",
      "section": "itemized",
      "name": "Pair of dark-wood end tables",
      "category": "Furniture",
      "room": "Living room",
      "description": "Two similar dark-wood one-drawer stands: one between the corner window and sofa (lower shelf stacked with books), one at the right end of the sectional.",
      "photos": "Photo 01, Photo 02, Photo 04",
      "disposition": "TBD",
      "notes": "Sell or donate as a pair with the lamps (ITEM-007) if the grouping helps."
    },
    {
      "id": "ITEM-007",
      "section": "itemized",
      "name": "Pair of ceramic-base table lamps",
      "category": "Lighting",
      "room": "Living room",
      "description": "Two lamps with decorative brown/cream ceramic bases and pleated light shades. One on the corner end table, one on the right-hand end table.",
      "photos": "Photo 01, Photo 02, Photo 04",
      "disposition": "TBD",
      "notes": "Sell or donate with the end tables. Shades are in apparent good condition."
    },
    {
      "id": "ITEM-008",
      "section": "itemized",
      "name": "Framed landscape painting",
      "category": "Decor/Art",
      "room": "Living room",
      "description": "Small framed landscape (fields/hills, warm tones, dark frame) hanging between the living-room windows.",
      "photos": "Photo 01, Photo 02",
      "disposition": "TBD",
      "notes": "Sell, gift, or keep. Confirm it is not a piece the buyers were told would stay."
    },
    {
      "id": "ITEM-009",
      "section": "itemized",
      "name": "Vertical wall art panel",
      "category": "Decor/Art",
      "room": "Living room, left of bookcases",
      "description": "Tall narrow mixed-media or canvas panel with warm/neutral tones, hanging on the wall toward the front windows.",
      "photos": "Photo 04",
      "disposition": "TBD",
      "notes": "Sell, gift, or donate. Harder to judge style/value from the distance in the photo."
    },
    {
      "id": "ITEM-010",
      "section": "itemized",
      "name": "Wall-mounted flat-screen TV",
      "category": "Electronics",
      "room": "Living room, above fireplace",
      "description": "Large black flat-screen television mounted above the fireplace mantel. Brand and size not readable in the photo.",
      "photos": "Photo 04",
      "disposition": "TBD",
      "notes": "Confirm whether it conveys with the house. If it goes, sell or haul; patch/paint the mount holes. Do not leave mounting hardware if the TV is removed. Confirm conveyance — TVs are often negotiated in the contract."
    },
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
    },
    {
      "id": "LOT-002",
      "section": "grouped lot",
      "name": "Bookshelf and mantel decor (including personal items)",
      "category": "Decor/Art",
      "room": "Living room",
      "description": "Contents of the built-in bookcases and fireplace mantel: two silver/pewter urns or vases, small white figurines, a decorative plate, a small bust, bowls, stacked books, several framed photos, framed certificates/diplomas, a vase of yellow flowers, and small mantel frames. The white built-in bookcases themselves appear to be fixtures.",
      "photos": "Photo 04",
      "disposition": "TBD",
      "notes": "Sort first: framed certificates and family photos should be kept or shredded, not donated. Remaining decor may be gifted, sold, or donated. Built-in shelves stay with the house."
    },
    {
      "id": "ITEM-011",
      "section": "itemized",
      "name": "Black tower air purifier",
      "category": "Electronics",
      "room": "Living room, beside front closet",
      "description": "Large black oval-tower HEPA-style air purifier with a recessed top control panel and ribbed housing, plugged in on the floor. Looks like a Honeywell/Coway-class unit. Appears clean and complete.",
      "photos": "Photo 03",
      "disposition": "TBD",
      "notes": "Likely sellable. Take it if you still want it at the new place; otherwise Marketplace or donate."
    },
    {
      "id": "LOT-003",
      "section": "grouped lot",
      "name": "Front-closet miscellaneous",
      "category": "Storage/Misc",
      "room": "Closet off living room",
      "description": "Board games on the shelf (Monopoly and at least one other boxed game), mixed wood and plastic hangers, a clear plastic bin with textiles, a black bag on the bin, a pair of grey/brown hiking boots, a slim red-and-black stick vacuum or floor cleaner, a black stand or tripod, and a loose board on the floor.",
      "photos": "Photo 03",
      "disposition": "TBD",
      "notes": "Games can be added to the basement game lot (ITEM-034) if you want one game pile. Boots, hangers, and the stick vac are donate or haul. Confirm what the black bag and tripod-like stand are."
    },
    {
      "id": "ITEM-012",
      "section": "itemized",
      "name": "Oval wood dining table",
      "category": "Furniture",
      "room": "Dining room",
      "description": "Oval wood dining table, mid-century style, shown with a white tablecloth. Size appears to seat six. Top condition not visible under the cloth.",
      "photos": "Photo 05, Photo 06",
      "disposition": "TBD",
      "notes": "Sell or donate with the six chairs and sideboard as a set if possible. Bulky; needs movers or a furniture pickup. Lift the cloth before listing so the top can be described."
    },
    {
      "id": "ITEM-013",
      "section": "itemized",
      "name": "Set of six mid-century dining chairs",
      "category": "Furniture",
      "room": "Dining room",
      "description": "Six matching mid-century wood chairs with sculpted open backs and black seats, including at least one armchair in the foreground. Appear in good used condition and match the table and sideboard.",
      "photos": "Photo 05, Photo 06",
      "disposition": "TBD",
      "notes": "Strong donate/sell candidate as a set of six with the table. Do not split if you can avoid it."
    },
    {
      "id": "ITEM-014",
      "section": "itemized",
      "name": "Mid-century wood sideboard / buffet",
      "category": "Furniture",
      "room": "Dining room",
      "description": "Walnut- or cherry-tone sideboard with tapered legs, two side cabinets, and a stack of three center drawers. Loaded with dishes in the photos. Appears in good condition.",
      "photos": "Photo 05, Photo 06",
      "disposition": "TBD",
      "notes": "Likely the most sellable dining piece after the chair set. Empty it, then sell or donate with the table and chairs."
    },
    {
      "id": "ITEM-015",
      "section": "itemized",
      "name": "White dinnerware and tea/coffee service",
      "category": "Kitchen/Dining",
      "room": "Dining room (on sideboard and table)",
      "description": "Stacked white dinner plates, additional plates, a stack of white bowls, and a white teapot/creamer/cup service on the sideboard and table. Looks like a complete everyday or guest set. No brand visible.",
      "photos": "Photo 05, Photo 06",
      "disposition": "TBD",
      "notes": "Gift, donate, or sell as one boxed lot. Worth packing carefully rather than treating as junk."
    },
    {
      "id": "ITEM-016",
      "section": "itemized",
      "name": "Pantry glassware and stemware",
      "category": "Kitchen/Dining",
      "room": "Pantry, glass-front cabinets",
      "description": "Multiple shelves of drinking glasses and stemware visible through the leaded/decorative glass cabinet doors (wine glasses, tumblers, and similar).",
      "photos": "Photo 11",
      "disposition": "TBD",
      "notes": "Pack and gift/donate/sell as a glassware lot. Check for a matching formal set before mixing it with everyday dishes."
    },
    {
      "id": "LOT-004",
      "section": "grouped lot",
      "name": "Dining tabletop accessories",
      "category": "Kitchen/Dining",
      "room": "Dining room",
      "description": "White tablecloth, glass floral centerpiece, pair of brass/bronze candlesticks with white tapers, a wine bottle, and a small bottle on the sideboard. A gold-toned platter is also on the sideboard.",
      "photos": "Photo 05, Photo 06",
      "disposition": "TBD",
      "notes": "Donate or pack with the dish lot. Candlesticks may be worth including in a housewares sale rather than hauling."
    },
    {
      "id": "ITEM-017",
      "section": "itemized",
      "name": "Dark-wood side chair with cream cushion",
      "category": "Furniture",
      "room": "Sunroom",
      "description": "Traditional dark-wood straight-back chair with a cream tie-on seat cushion. Different style from the dining set. Sitting in the middle of the tiled sunroom.",
      "photos": "Photo 07",
      "disposition": "TBD",
      "notes": "Donate or sell separately from the dining chairs. Cushion can go with it."
    },
    {
      "id": "LOT-005",
      "section": "grouped lot",
      "name": "Sunroom plants, baskets, and bench contents",
      "category": "Storage/Misc",
      "room": "Sunroom",
      "description": "Windowsill potted plants (several look dried or spent), hanging greenery, two woven seagrass/wicker baskets on the built-in bench, at least two bicycle helmets in a basket, loose clothes/fabric, a plastic bag under the bench, and an open cardboard moving box. The built-in bench and radiator cover appear to be fixtures.",
      "photos": "Photo 07",
      "disposition": "TBD",
      "notes": "Dead plants and open boxes: haul/trash. Live plants, baskets, and helmets: gift, donate, or take. Built-in bench stays."
    },
    {
      "id": "ITEM-018",
      "section": "itemized",
      "name": "Cream faux-fur bean bag sofa",
      "category": "Furniture",
      "room": "Office / family room",
      "description": "Large cream/white fuzzy bean bag sofa near the sliding door. The original carton, labeled 'BEAN BAG SOFA / MADE IN CHINA' (RY05200001), is in the basement closet.",
      "photos": "Photo 09, Photo 15",
      "disposition": "TBD",
      "notes": "Bulky and often hard to resell used. Donate if a charity will take it, otherwise haul. Keep or recycle the carton."
    },
    {
      "id": "ITEM-019",
      "section": "itemized",
      "name": "White desk / work table",
      "category": "Furniture",
      "room": "Office / family room",
      "description": "Large solid white desk or work table (peninsula/island style in the photos) with a clear chair mat beside it and a trash can under one end. Top is covered with supplies in the photos.",
      "photos": "Photo 08",
      "disposition": "TBD",
      "notes": "Sell or donate after it is cleared. Bulky but a simple shape to move."
    },
    {
      "id": "ITEM-020",
      "section": "itemized",
      "name": "Light-wood desktop hutch / organizer",
      "category": "Furniture",
      "room": "Office / family room, on the white desk",
      "description": "Small light-wood hutch or cubby organizer sitting on the white desk, one drawer slightly open, with a second wood riser beside it holding a bowl and remote.",
      "photos": "Photo 08",
      "disposition": "TBD",
      "notes": "Donate or sell with the desk, or treat as a small standalone piece."
    },
    {
      "id": "ITEM-021",
      "section": "itemized",
      "name": "Small white two-drawer cabinet",
      "category": "Furniture",
      "room": "Office / family room, left side",
      "description": "Low white two-drawer cabinet or file cabinet with supplies stacked on top (tape, papers, small boxes).",
      "photos": "Photo 09",
      "disposition": "TBD",
      "notes": "Donate or sell. Easy to move once emptied."
    },
    {
      "id": "ITEM-022",
      "section": "itemized",
      "name": "HP multifunction printer",
      "category": "Electronics",
      "room": "Office / family room",
      "description": "HP white-and-black multifunction printer with an ADF/scanner lid and control screen, sitting on a small stand near the window. Appears to be a color LaserJet or OfficeJet MFP.",
      "photos": "Photo 08",
      "disposition": "TBD",
      "notes": "Sell or donate if it works; otherwise e-waste. Remove any remaining paper and ink/toner, and wipe the device — printers can hold document images."
    },
    {
      "id": "ITEM-023",
      "section": "itemized",
      "name": "Impressionist cityscape painting",
      "category": "Decor/Art",
      "room": "Office / family room, right wall",
      "description": "Colorful painting of a waterfront or city at dusk (blues, oranges, yellows), unframed or thinly edged, hanging above the printer area.",
      "photos": "Photo 08",
      "disposition": "TBD",
      "notes": "Likely the most sellable art in this room. Gift, sell, or keep."
    },
    {
      "id": "ITEM-024",
      "section": "itemized",
      "name": "Framed camel / animal artwork",
      "category": "Decor/Art",
      "room": "Office / family room, left wall",
      "description": "Horizontal framed print or painting of a line of camels (or similar animals) in a landscape, dark frame, hanging above the through-wall unit.",
      "photos": "Photo 08, Photo 09",
      "disposition": "TBD",
      "notes": "Gift, sell, or donate."
    },
    {
      "id": "ITEM-025",
      "section": "itemized",
      "name": "Black computer monitor (on floor)",
      "category": "Electronics",
      "room": "Office / family room, on the floor against the wall",
      "description": "Black flat-panel display standing on edge among boxes, separate from the upstairs dual-monitor desk. Size and whether it works are not clear.",
      "photos": "Photo 08",
      "disposition": "TBD",
      "notes": "Test if you can; sell or e-waste. Do not donate a dead display. Distinct from the two monitors on the standing desk (ITEM-036)."
    },
    {
      "id": "LOT-006",
      "section": "grouped lot",
      "name": "Office / family-room miscellaneous and packing materials",
      "category": "Storage/Misc",
      "room": "Office / family room",
      "description": "Open cardboard boxes (including an REI Co-op box), a black plastic crate on a clear bin, a roll of white packing paper or similar, bubble wrap and foam stacks, a green reusable bag, a blue logo tote, stuffed animals (teal plush and a lion), a blue detergent bottle, a green spray bottle, mesh pencil cups and office supplies, a small tool handful (screwdrivers, pliers), yellow plastic strips, a brown REI paper bag, a small electronics box, a Reynolds Wrap box, a green-and-white serving bowl, a clear chair mat, and a trash can with liner. Also stacked packing foam, blankets, and a white bag of packing material along the left wall.",
      "photos": "Photo 08, Photo 09",
      "disposition": "TBD",
      "notes": "Use packing materials for the move, then recycle. Stuffed animals and the tote: gift or donate. Tools can go to a tools lot or donate. Trash the open/used consumables. Check boxes before hauling — contents are not fully visible."
    },
    {
      "id": "ITEM-026",
      "section": "itemized",
      "name": "Rear-deck patio table, chairs, and teal umbrella",
      "category": "Outdoor/Patio",
      "room": "Rear wood deck",
      "description": "Patio set on the rear wood deck: a closed teal/green market umbrella, a metal patio table, and several metal patio chairs (one with a light-colored seat visible). First seen through the office sliding door and later photographed from the yard. The wood deck, stairs, railings, and lattice are house structure and convey (see fixtures). The gas grill on the same deck is listed separately as ITEM-077.",
      "photos": "Photo 09, Photo 34",
      "disposition": "TBD",
      "notes": "Sell, donate, or haul as a set. Distinct from the backyard paver-patio furniture (ITEM-075). The deck itself stays with the house."
    },
    {
      "id": "ITEM-027",
      "section": "itemized",
      "name": "KitchenAid stand mixer",
      "category": "Kitchen/Dining",
      "room": "Kitchen counter",
      "description": "Classic stainless/silver KitchenAid tilt-head stand mixer with bowl, on the counter to the right of the cooktop. Appears complete and in good used condition.",
      "photos": "Photo 10",
      "disposition": "TBD",
      "notes": "Among the easier kitchen items to sell. Gift, take, or list used. Do not put this in a haul pile."
    },
    {
      "id": "LOT-007",
      "section": "grouped lot",
      "name": "Kitchen countertop tools and small appliances",
      "category": "Kitchen/Dining",
      "room": "Kitchen",
      "description": "Four-slice stainless toaster, stainless electric kettle, wood knife block with several knives, utensil crock with wooden spoons, black over-the-sink dish rack, hanging potholder, and a small kitchen floor mat. Built-in cabinets, sink, cooktop, and dishwasher are fixtures (see fixture list).",
      "photos": "Photo 10",
      "disposition": "TBD",
      "notes": "Donate as a kitchen lot, or sell the knife set if it is a better brand once pulled from the block. Discard worn mat and open sponges/soaps if any."
    },
    {
      "id": "LOT-008",
      "section": "grouped lot",
      "name": "Pantry loose items (excluding glassware)",
      "category": "Kitchen/Dining",
      "room": "Pantry",
      "description": "Large metal roasting pan on top of the cabinets, two tall plastic dry-goods dispensers, a striped fabric hamper/basket, a rectangular cutting board or baking sheet leaning by the sink, and open food packages plus a cardboard box of dry goods on the floor. Pantry cabinets themselves are built-in.",
      "photos": "Photo 11",
      "disposition": "TBD",
      "notes": "Food: keep, give away, or discard by expiration. Roaster, board, dispensers, and hamper: donate. Cabinets stay."
    },
    {
      "id": "ITEM-028",
      "section": "itemized",
      "name": "LG front-load washer",
      "category": "Appliances",
      "room": "Laundry room",
      "description": "White LG front-load washing machine, left unit of the side-by-side pair (detergent drawer visible). Appears clean and relatively recent. The laundry room has a matching LG washer and dryer pair.",
      "photos": "Photo 12",
      "disposition": "TBD",
      "notes": "Confirm whether the pair conveys with the house. If not, it is a strong sell or take candidate. Bulky; needs a proper appliance move and hose disconnect. Confirm conveyance — often included in a sale, but not automatic."
    },
    {
      "id": "ITEM-029",
      "section": "itemized",
      "name": "LG front-load dryer",
      "category": "Appliances",
      "room": "Laundry room",
      "description": "White LG front-load dryer, right unit of the side-by-side pair, with a light-blue laundry basket on top. Matches the washer.",
      "photos": "Photo 12",
      "disposition": "TBD",
      "notes": "Treat as a pair with ITEM-028. Confirm conveyance, then sell, take, or leave per the contract. Confirm conveyance with the washer."
    },
    {
      "id": "LOT-009",
      "section": "grouped lot",
      "name": "Laundry accessories and cleaning tools",
      "category": "Storage/Misc",
      "room": "Laundry room",
      "description": "Light-blue plastic laundry basket, white two-step stool, brooms, mops, a dustpan, and other long-handled cleaning tools stacked at the right wall, plastic hangers on the wood rod, and assorted cleaning-supply bottles on the utility counter. Cabinets, utility sink, and the hanging rod appear built-in.",
      "photos": "Photo 12",
      "disposition": "TBD",
      "notes": "Donate useful tools and the stool, or haul cheap plastic. Do not leave half-used chemicals if the house is being turned over empty; dispose of them properly."
    },
    {
      "id": "ITEM-030",
      "section": "itemized",
      "name": "Grey modular sectional and tufted ottoman",
      "category": "Furniture",
      "room": "Basement rec room",
      "description": "Large grey upholstered modular sectional with chaise/corner pieces and a matching tufted grey ottoman. Several throw pillows (damask, floral, solid) and a pink cloth are on the sofa. Appears clean, lightly used.",
      "photos": "Photo 13, Photo 14",
      "disposition": "TBD",
      "notes": "Bulky; sell or donate (include the pillows). Measure door/stair clearance before promising a pickup."
    },
    {
      "id": "ITEM-031",
      "section": "itemized",
      "name": "Beige and gold wavy-pattern area rug",
      "category": "Rug/Textiles",
      "room": "Basement rec room",
      "description": "Large area rug in beige, cream, and gold with an abstract wavy pattern, under the sectional and ottoman. Condition looks acceptable from the photos; edges and underside not inspected.",
      "photos": "Photo 13, Photo 14",
      "disposition": "TBD",
      "notes": "Sell or donate with the sofa, or separately. Vacuum and check for stains before listing."
    },
    {
      "id": "ITEM-032",
      "section": "itemized",
      "name": "Schwinn elliptical trainer",
      "category": "Fitness/Sports",
      "room": "Basement rec room",
      "description": "Schwinn elliptical (name in red script on the console), silver-and-black frame, moving handlebars, on a long black exercise mat. Console bezel shows some scuffs at the corners. A tall pale column-like object stands behind it (possible fan, heater, or cover — see unclear list).",
      "photos": "Photo 13, Photo 14",
      "disposition": "TBD",
      "notes": "Sellable used if it powers on; otherwise haul (heavy). Include the mat. Test before listing. Needs two people or an equipment dolly to get upstairs."
    },
    {
      "id": "ITEM-033",
      "section": "itemized",
      "name": "Set of dumbbells (about five pairs)",
      "category": "Fitness/Sports",
      "room": "Basement rec room, on the exercise mat",
      "description": "Approximately ten dumbbells in mixed weights: black vinyl pairs, grey/silver pairs, and a light pair. Exact poundages not readable.",
      "photos": "Photo 13, Photo 14",
      "disposition": "TBD",
      "notes": "Easy to sell as a set. Do not haul if they are complete; even used dumbbells move quickly."
    },
    {
      "id": "ITEM-034",
      "section": "itemized",
      "name": "Board-game collection",
      "category": "Games/Recreation",
      "room": "Basement rec room floor, plus games in the front closet",
      "description": "On the basement floor: Ticket to Ride (at least one box, possibly two), a game with 'USA' on the lid (full title not fully legible), and a stack of additional boxed games. Front closet shelf also has Monopoly and at least one other game (see LOT-003).",
      "photos": "Photo 13, Photo 14, Photo 03",
      "disposition": "TBD",
      "notes": "Gift or sell as one game lot. Ticket to Ride alone is usually worth listing rather than hauling. Combine with the closet games if you want a single decision."
    },
    {
      "id": "ITEM-035",
      "section": "itemized",
      "name": "Basement and hallway framed art (two pieces)",
      "category": "Decor/Art",
      "room": "Basement rec room and hallway",
      "description": "One landscape (or similar) in a black frame on the wall behind the elliptical; one landscape in a gold/wood frame on the hallway wall beyond.",
      "photos": "Photo 14",
      "disposition": "TBD",
      "notes": "Gift, sell, or donate. Not inspected up close."
    },
    {
      "id": "LOT-010",
      "section": "grouped lot",
      "name": "Basement rec-room miscellaneous",
      "category": "Storage/Misc",
      "room": "Basement rec room and adjoining hall",
      "description": "Mint/teal plastic storage bin with a black crate or lid on top, small boxes on the sofa, an ironing board leaning by the closet doors, a wicker basket on a white built-in shelf, and white storage cubes plus a bin in the hallway. A dark object near the closet doors may be a second vacuum or part of the elliptical — see unclear list. Built-in shelves and closet doors stay.",
      "photos": "Photo 13, Photo 14",
      "disposition": "TBD",
      "notes": "Empty bins and sort. Ironing board: donate or haul. Confirm the dark object before the haul day."
    },
    {
      "id": "ITEM-036",
      "section": "itemized",
      "name": "Olive hiking backpack",
      "category": "Outdoor/Patio",
      "room": "Basement closet",
      "description": "Olive-green hiking backpack with blue zipper pulls and straps, mid-size, sitting on a wire shelf. Looks to be in good condition (REI/Osprey-class appearance; brand not clearly readable).",
      "photos": "Photo 15",
      "disposition": "TBD",
      "notes": "Take, gift, or sell. Better than a haul item if the fabric and zippers are sound."
    },
    {
      "id": "ITEM-037",
      "section": "itemized",
      "name": "GSI Outdoors Bugaboo Camper cookset",
      "category": "Outdoor/Patio",
      "room": "Basement closet",
      "description": "Boxed GSI Outdoors Bugaboo Camper camping cookset (pots/pans shown on the carton). Box looks intact; unclear whether opened.",
      "photos": "Photo 15",
      "disposition": "TBD",
      "notes": "Sellable, especially if unused. Gift or list rather than hauling."
    },
    {
      "id": "LOT-011",
      "section": "grouped lot",
      "name": "Camping and basement-closet gear",
      "category": "Outdoor/Patio",
      "room": "Basement closet",
      "description": "Black duffel/sports bags on the top shelf, stuff sacks or sleeping bags, a black lantern, a blue foam roller, camouflage netting or leafy garland, a burgundy berry wreath/arrangement, several clear plastic bins, a stack of shallow clear drawers, decorative tins, a grey cushion, small bottles, and the empty bean-bag sofa carton. Wire shelving appears built-in and should stay.",
      "photos": "Photo 15",
      "disposition": "TBD",
      "notes": "Sleeping bags, lantern, and duffels: donate or take. Foam roller and wreath: donate or haul. Recycle the empty carton. Open bins and sort before a pickup — contents are only partly visible."
    },
    {
      "id": "ITEM-038",
      "section": "itemized",
      "name": "Shark upright vacuum",
      "category": "Appliances",
      "room": "Basement utility / storage room",
      "description": "Purple-and-silver Shark upright vacuum (Navigator-style), hose and wand on board, standing in the aisle. Looks complete and reasonably clean.",
      "photos": "Photo 17",
      "disposition": "TBD",
      "notes": "Sell or donate if it runs; otherwise e-waste/haul. There may be a second, slimmer vac in the front closet (LOT-003)."
    },
    {
      "id": "ITEM-039",
      "section": "itemized",
      "name": "Portable dehumidifier",
      "category": "Appliances",
      "room": "Basement utility / storage room",
      "description": "White-and-black portable dehumidifier on the floor near the water heater and brick wall, power cord visible. Brand and tank size not readable. This is a movable appliance, not the house sump system.",
      "photos": "Photo 17",
      "disposition": "TBD",
      "notes": "Useful in a basement; take, sell, or leave only if the contract says it stays. Empty the tank before moving."
    },
    {
      "id": "ITEM-040",
      "section": "itemized",
      "name": "Black tower fan (utility room)",
      "category": "Electronics",
      "room": "Basement utility shelves",
      "description": "Black tower fan standing on a mid shelf in the utility room. Separate from the bedroom tower fan (ITEM-051).",
      "photos": "Photo 17",
      "disposition": "TBD",
      "notes": "Donate or sell. Two tower fans are in the house; keep them tagged as separate items."
    },
    {
      "id": "LOT-012",
      "section": "grouped lot",
      "name": "Utility-shelf supplies",
      "category": "Storage/Misc",
      "room": "Basement utility / storage room",
      "description": "Bulk paper towels, a white 'International Food' bucket, a 3M carton, a Walgreens humidifier box, medical/mask boxes, a U-Haul carton, a blue bag, small cutting boards, a white planter or bucket, a standing white wire rack, and miscellaneous shelf clutter. The water heater and building wiring/plumbing are fixtures.",
      "photos": "Photo 17",
      "disposition": "TBD",
      "notes": "Keep usable supplies, donate unopened goods, recycle boxes, haul the rest. Do not leave open chemicals. Water heater stays."
    },
    {
      "id": "LOT-013",
      "section": "grouped lot",
      "name": "Basement bathroom linens, toiletries, and removable mirror",
      "category": "Rug/Textiles",
      "room": "Basement bathroom",
      "description": "Dark grey/black plush bath mat, light-blue hand towel, toiletries on the vanity (lotions, deodorant, pump bottle, wooden hairbrush), shower bottles in the stall, and a dark wood-framed rectangular mirror above the sink. Vanity, toilet, shower enclosure, and vanity light appear to be fixtures; the mirror may or may not be attached independently.",
      "photos": "Photo 16",
      "disposition": "TBD",
      "notes": "Linens: wash and donate, or discard if worn. Toiletries: take or trash. Confirm whether the wood-framed mirror is a fixture before removing it."
    },
    {
      "id": "ITEM-041",
      "section": "itemized",
      "name": "Beige upholstered bed (appears queen)",
      "category": "Furniture",
      "room": "Upstairs bedroom (vaulted cream room)",
      "description": "Upholstered bed with a tall beige patterned fabric headboard and matching side rails/base, made up with a white/beige leaf-pattern duvet and two pillows. Appears to be a queen. Mattress condition not inspected.",
      "photos": "Photo 18",
      "disposition": "TBD",
      "notes": "Sell or donate the frame. Mattresses are often not accepted by charities and may need a haul or a mattress-recycling pickup. Confirm size."
    },
    {
      "id": "ITEM-042",
      "section": "itemized",
      "name": "Pair of dark-wood nightstands",
      "category": "Furniture",
      "room": "Upstairs bedroom (vaulted cream room)",
      "description": "Two matching dark-wood nightstands; the right-hand one has a drawer and an open lower shelf.",
      "photos": "Photo 18",
      "disposition": "TBD",
      "notes": "Sell or donate as a pair, with or without the bed."
    },
    {
      "id": "LOT-014",
      "section": "grouped lot",
      "name": "Cream-bedroom bedding and bedside smalls",
      "category": "Rug/Textiles",
      "room": "Upstairs bedroom (vaulted cream room)",
      "description": "Leaf-pattern duvet/comforter, pillows and shams, a small table lamp with a white shade and blue-and-white base, a tissue box, and other small bedside items. Ceiling fan and cellular blinds appear to be fixtures.",
      "photos": "Photo 18",
      "disposition": "TBD",
      "notes": "Donate clean bedding; discard worn linens. The small lamp can ride with the nightstands or go into a housewares donate box."
    },
    {
      "id": "LOT-015",
      "section": "grouped lot",
      "name": "Blue upstairs bathroom linens and accessories",
      "category": "Rug/Textiles",
      "room": "Upstairs bathroom (blue walls)",
      "description": "Grey/purple plush bath mat, light-blue bath towel on the shower, sage/olive hand towel on the vanity ring, a small stainless trash can, and a few toiletries on the vanity. Shower door, vanity, toilet, and blinds appear to be fixtures.",
      "photos": "Photo 19",
      "disposition": "TBD",
      "notes": "Donate or discard linens; empty the trash can; take or toss toiletries."
    },
    {
      "id": "ITEM-043",
      "section": "itemized",
      "name": "Mint channel-tufted daybed",
      "category": "Furniture",
      "room": "Upstairs bedroom (aqua wave-painted room)",
      "description": "Light mint/aqua upholstered daybed with vertical channel tufting, bolsters, blue patterned bedding, a grey throw, and pillows. Appears to be a twin daybed or sofa-bed. Tapered legs. Good used condition from the photos.",
      "photos": "Photo 20, Photo 21",
      "disposition": "TBD",
      "notes": "Sell or donate. Attractive piece; worth listing before a haul. Bedding can go with it or into the linen donate pile."
    },
    {
      "id": "ITEM-044",
      "section": "itemized",
      "name": "Tall black-framed full-length mirror",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (aqua room), against the door/wall",
      "description": "Tall rectangular full-length mirror in a black frame, leaning or hung on the door or adjacent wall.",
      "photos": "Photo 20",
      "disposition": "TBD",
      "notes": "Sell or donate. Pack carefully. (A person is visible in the album photo reflection; that is not an inventory item.)"
    },
    {
      "id": "ITEM-045",
      "section": "itemized",
      "name": "Electric standing desk (Flexispot-style)",
      "category": "Furniture",
      "room": "Upstairs bedroom (aqua room)",
      "description": "Light wood-grain top on a white electric-height base with a logo consistent with Flexispot (or similar). Dual monitors, small desk objects, and under-desk cables/power strip are on and under it. Appears in good condition.",
      "photos": "Photo 20, Photo 21",
      "disposition": "TBD",
      "notes": "Sellable used. Remove electronics before a furniture pickup. Confirm whether a computer/dock is mounted under the desktop (see unclear list)."
    },
    {
      "id": "ITEM-046",
      "section": "itemized",
      "name": "Dual computer monitors",
      "category": "Electronics",
      "room": "Upstairs bedroom (aqua room), on the standing desk",
      "description": "Two black computer monitors on stands, side by side on the standing desk. Brands and sizes not readable. Separate from the monitor on the office floor (ITEM-025).",
      "photos": "Photo 21",
      "disposition": "TBD",
      "notes": "Sell, take, or e-waste. Wipe drives/devices if a computer is attached. Pack screens separately from the desk."
    },
    {
      "id": "ITEM-047",
      "section": "itemized",
      "name": "Black mesh ergonomic office chair",
      "category": "Furniture",
      "room": "Upstairs bedroom (aqua room)",
      "description": "Black mesh swivel office chair with lumbar support and a five-star base, mid-to-high-back, sitting on a clear chair mat. Appearance is closer to a quality ergonomic chair than a basic task chair.",
      "photos": "Photo 20, Photo 21",
      "disposition": "TBD",
      "notes": "Likely sellable. Donate only if it is a lesser brand once checked. Easy to move."
    },
    {
      "id": "ITEM-048",
      "section": "itemized",
      "name": "Light-wood rolling stool",
      "category": "Furniture",
      "room": "Upstairs bedroom (aqua room)",
      "description": "Light wood seat on a white five-star rolling base (stool height), in the foreground of photo 20.",
      "photos": "Photo 20",
      "disposition": "TBD",
      "notes": "Donate or sell as a small desk piece."
    },
    {
      "id": "LOT-016",
      "section": "grouped lot",
      "name": "Daybed-room desk and window smalls",
      "category": "Storage/Misc",
      "room": "Upstairs bedroom (aqua room)",
      "description": "Clear plastic chair mat, a black modern floor lamp by the window, small desk accessories (frames, bottles, pens), under-desk cabling and a power strip, and the daybed bedding/throw if not kept with the daybed. White curtains are in LOT-022. The black wire-cage pendant lights appear to be fixtures.",
      "photos": "Photo 20, Photo 21",
      "disposition": "TBD",
      "notes": "Donate the lamp and mat, or haul. Coil and take or discard cables. Confirm any computer under the desk before the room is emptied."
    },
    {
      "id": "LOT-017",
      "section": "grouped lot",
      "name": "Penny-tile bathroom linens and toiletries",
      "category": "Rug/Textiles",
      "room": "Upstairs bathroom (blue penny-tile floor)",
      "description": "White fluffy bath rug, grey/teal hand towel, a white towel or mat in the shower, and small toiletries/tissues on the toilet tank and vanity. Vanity, mirror, and glass shower appear to be fixtures.",
      "photos": "Photo 22",
      "disposition": "TBD",
      "notes": "Donate or discard linens; take or toss toiletries."
    },
    {
      "id": "ITEM-049",
      "section": "itemized",
      "name": "Brown leather armchair and ottoman",
      "category": "Furniture",
      "room": "Upstairs den (green-accent room)",
      "description": "Overstuffed brown leather armchair with a matching leather ottoman. Leather shows visible wear consistent with regular use, but the set is complete and intact.",
      "photos": "Photo 23",
      "disposition": "TBD",
      "notes": "Sell if the wear is acceptable in photos; otherwise donate. Treat as one set."
    },
    {
      "id": "ITEM-050",
      "section": "itemized",
      "name": "Light-wood bow-front desk",
      "category": "Furniture",
      "room": "Upstairs den, under the window",
      "description": "Light-wood desk with a gently curved/bow front and drawers, placed under the window. Surface has papers, bottles, a wire basket, and small electronics.",
      "photos": "Photo 23",
      "disposition": "TBD",
      "notes": "Sell or donate after it is cleared. Simple to move."
    },
    {
      "id": "ITEM-051",
      "section": "itemized",
      "name": "Drafting board or artist's table on a stand",
      "category": "Furniture",
      "room": "Upstairs den, left side",
      "description": "Large tilted board in a black stand (drafting table, artist's easel, or a large framed board on a stand), next to a low white cabinet or dresser.",
      "photos": "Photo 23",
      "disposition": "TBD",
      "notes": "Donate or sell to an art/student buyer. Confirm whether the board is a piece of art or a work surface before listing."
    },
    {
      "id": "ITEM-052",
      "section": "itemized",
      "name": "Hard-shell instrument case",
      "category": "Music/Instruments",
      "room": "Upstairs den closet",
      "description": "Black hard case standing vertically in the closet, shaped like a guitar (or similar instrument) case. It is not open in the photo, so it is unknown whether an instrument is inside.",
      "photos": "Photo 24",
      "disposition": "TBD",
      "notes": "Open it before any haul. If a guitar or other instrument is inside, that is a keep/sell item, not a case-only donate."
    },
    {
      "id": "LOT-018",
      "section": "grouped lot",
      "name": "Den closet and desk miscellaneous",
      "category": "Storage/Misc",
      "room": "Upstairs den and its closet",
      "description": "Grey camera-style sling bag, a red-and-white Canon box, stacked plastic containers, folders, wooden hangers, gift-wrap rolls and shopping bags, black bags/backpacks on the closet floor, a clear plastic bin on the den floor, a small beige rug or mat under the desk, and a board leaning on the right. Built-in closet shelving stays.",
      "photos": "Photo 23, Photo 24",
      "disposition": "TBD",
      "notes": "Open the Canon box and camera bag — they may hold a camera, ink, or empty packaging. Gift wrap: donate or toss. Recycle boxes. Built-in closet stays."
    },
    {
      "id": "ITEM-053",
      "section": "itemized",
      "name": "White platform bed (appears queen)",
      "category": "Furniture",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "White platform or panel bed frame, appears queen, with white bedding, a cream throw, and a patterned mattress or bed-skirt edge visible. A small hanging decoration/mobile is near the windows.",
      "photos": "Photo 25",
      "disposition": "TBD",
      "notes": "Sell or donate the frame. Mattress may need a haul or recycling pickup. Distinct from the beige upholstered bed in the cream room."
    },
    {
      "id": "ITEM-054",
      "section": "itemized",
      "name": "Wide white dresser",
      "category": "Furniture",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Long white dresser with multiple drawers (about nine, dark cup pulls), used as a dressing surface. Toiletries and small decor are on top.",
      "photos": "Photo 25, Photo 27",
      "disposition": "TBD",
      "notes": "Sell or donate once emptied. Sturdy, easy-to-list piece. Check all drawers before a pickup."
    },
    {
      "id": "ITEM-055",
      "section": "itemized",
      "name": "White two-drawer nightstand",
      "category": "Furniture",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "White two-drawer nightstand to the right of the bed. A framed world map is leaning near it.",
      "photos": "Photo 25, Photo 27",
      "disposition": "TBD",
      "notes": "Sell or donate with the bed and dresser if you want one bedroom set."
    },
    {
      "id": "ITEM-056",
      "section": "itemized",
      "name": "Black tower fan (bedroom)",
      "category": "Electronics",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Black oscillating-style tower fan on a round base, standing in front of the dresser. Brand not readable from the back of the unit. Distinct from the utility-room tower fan (ITEM-040).",
      "photos": "Photo 25, Photo 27",
      "disposition": "TBD",
      "notes": "Donate or sell. Tag it separately from the utility-room fan so they are not double-counted."
    },
    {
      "id": "ITEM-057",
      "section": "itemized",
      "name": "White chevron storage ottoman",
      "category": "Furniture",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "White upholstered cube/ottoman with a chevron or zigzag texture, used as a seat or storage near the windows. Two wicker baskets sit beside it.",
      "photos": "Photo 25, Photo 26",
      "disposition": "TBD",
      "notes": "Donate or sell. Open it — these often hold linens or odds and ends."
    },
    {
      "id": "ITEM-058",
      "section": "itemized",
      "name": "Framed typographic print",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Black-framed typographic or lyric-style print with a crown motif and the word 'FOR' (or similar), hanging on the long wall.",
      "photos": "Photo 26",
      "disposition": "TBD",
      "notes": "Gift, keep, or donate. Personal/graphic style — probably not a general-sale highlight."
    },
    {
      "id": "ITEM-059",
      "section": "itemized",
      "name": "Large corkboard with photos and memorabilia",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Large black-framed cork/bulletin board densely pinned with photos, notes, and personal memorabilia.",
      "photos": "Photo 26",
      "disposition": "TBD",
      "notes": "Keep or sort privately. Do not donate or haul until personal photos and papers are removed."
    },
    {
      "id": "ITEM-060",
      "section": "itemized",
      "name": "Low white bookcase with books and media",
      "category": "Furniture",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Low white bookcase or cube unit packed with paperbacks, graphic novels, or similar, plus a black magazine file on the floor that appears to hold magazines, albums, or records.",
      "photos": "Photo 26",
      "disposition": "TBD",
      "notes": "Decide on the books/media as one lot (gift, sell, or donate). The case can be sold or donated empty. Flip through the file — if those are records, they are worth sorting, not hauling."
    },
    {
      "id": "ITEM-061",
      "section": "itemized",
      "name": "Framed world map (gold on white)",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Framed world map with gold continents on a white background, leaning against the wall near the nightstand and dresser.",
      "photos": "Photo 25, Photo 27",
      "disposition": "TBD",
      "notes": "Gift, sell, or donate. Easy to pack."
    },
    {
      "id": "ITEM-062",
      "section": "itemized",
      "name": "Framed landscape photo (between windows)",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Small framed landscape or sunset photograph hanging on the wall between the window groups.",
      "photos": "Photo 25",
      "disposition": "TBD",
      "notes": "Gift, keep, or donate."
    },
    {
      "id": "ITEM-063",
      "section": "itemized",
      "name": "Two framed artworks leaning on the floor",
      "category": "Decor/Art",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Two frames leaning against the baseboard: one with a red/blue star motif and one in a light wood frame (image not fully visible).",
      "photos": "Photo 26",
      "disposition": "TBD",
      "notes": "Gift or donate. Low effort to include in an art/donate box."
    },
    {
      "id": "LOT-019",
      "section": "grouped lot",
      "name": "Multi-window bedroom miscellaneous",
      "category": "Storage/Misc",
      "room": "Upstairs bedroom (multi-window, light blue)",
      "description": "Two white wicker baskets (one with bottles), a clear plastic storage bin, dresser-top toiletries and small decor (including dried flowers and a small framed picture), a colorful Dala-style horse in the window, a hanging mobile or string decoration, and a spray can on the floor. Window blinds appear to be fixtures.",
      "photos": "Photo 25, Photo 26, Photo 27",
      "disposition": "TBD",
      "notes": "Empty the baskets and bin. Toiletries: take or trash. Figurine and small decor: gift or donate. Recycle or properly dispose of the spray can."
    },
    {
      "id": "LOT-020",
      "section": "grouped lot",
      "name": "Linen-closet bedding and towels",
      "category": "Rug/Textiles",
      "room": "Linen closet (upper hall)",
      "description": "Multiple shelves of folded comforters, blankets, sheets, and towels in cream, grey, blue, pink, and floral patterns, plus additional washcloths and a red polka-dot textile on lower shelves. Wire shelving appears built-in and should stay.",
      "photos": "Photo 28",
      "disposition": "TBD",
      "notes": "This is a real donate volume if the linens are clean. Sort stained or worn pieces to trash. Do not leave the closet full if the house is being delivered empty."
    },
    {
      "id": "LOT-021",
      "section": "grouped lot",
      "name": "Linen-closet sundries",
      "category": "Storage/Misc",
      "room": "Linen closet (upper hall)",
      "description": "Hair dryer, Aquaphor and other bottles, a black case or bag, a remote, a blue plastic jug, a spray can, and a pair of shoes or sneakers on the lower shelves.",
      "photos": "Photo 28",
      "disposition": "TBD",
      "notes": "Take or trash toiletries and the hair dryer (donate only if you want to). Shoes: donate or toss. Recycle/empty containers."
    },
    {
      "id": "ITEM-064",
      "section": "itemized",
      "name": "Beige trellis / leaf hallway rug",
      "category": "Rug/Textiles",
      "room": "Hall outside the linen closet",
      "description": "Beige area rug or runner with a dark trellis or leafy pattern, visible at the linen-closet threshold. Full size is not shown.",
      "photos": "Photo 28",
      "disposition": "TBD",
      "notes": "Donate or sell if clean; otherwise haul. Confirm how far it extends down the hall."
    },
    {
      "id": "LOT-022",
      "section": "grouped lot",
      "name": "Removable curtains (multiple rooms)",
      "category": "Rug/Textiles",
      "room": "Living room, dining room, and aqua bedroom",
      "description": "White sheer curtains on the living-room bay and side windows and on the dining-room windows (dark rods); white curtains on a rod in the aqua daybed bedroom. Cellular/honeycomb blinds in other rooms are listed as likely fixtures.",
      "photos": "Photo 01, Photo 02, Photo 04, Photo 05, Photo 20, Photo 21",
      "disposition": "TBD",
      "notes": "Confirm whether any of these convey as window treatments. If not, take, donate, or discard. Rods may come down with the curtains if they are not original to the house."
    },
    {
      "id": "FIXTURE-001",
      "section": "fixture / conveyance",
      "name": "Dining-room chandelier",
      "category": "Lighting",
      "room": "Dining room",
      "description": "Dark-metal chandelier with multiple glass shades, hanging over the dining table.",
      "photos": "Photo 05",
      "disposition": "TBD",
      "notes": "Likely a fixture that stays unless the contract says otherwise. If you plan to take it, that needs to be agreed and a replacement installed. Likely conveys; confirm before removal."
    },
    {
      "id": "FIXTURE-002",
      "section": "fixture / conveyance",
      "name": "Ceiling fans",
      "category": "Lighting",
      "room": "Office/family room and cream upstairs bedroom",
      "description": "Wood-blade ceiling fan with a light kit in the office/family room; white ceiling fan in the vaulted cream bedroom. Black wire-cage pendants in the aqua bedroom also appear installed.",
      "photos": "Photo 08, Photo 09, Photo 18, Photo 20",
      "disposition": "TBD",
      "notes": "Treat as fixtures unless already excluded. Removing them means electrical caps and a replacement light. Likely conveys."
    },
    {
      "id": "FIXTURE-003",
      "section": "fixture / conveyance",
      "name": "Through-wall HVAC unit",
      "category": "Appliances",
      "room": "Office / family room, under the side windows",
      "description": "Older cream through-wall or built-in heating/cooling unit with a brown lower panel and a grille face, under the windows in the office/family room.",
      "photos": "Photo 08, Photo 09",
      "disposition": "TBD",
      "notes": "This reads as a built-in mechanical unit, not a portable appliance. It should stay unless a contract exclusion says otherwise. Likely conveys / part of the house systems."
    },
    {
      "id": "FIXTURE-004",
      "section": "fixture / conveyance",
      "name": "Built-in dishwasher",
      "category": "Appliances",
      "room": "Kitchen",
      "description": "Stainless under-counter dishwasher, installed in the kitchen run.",
      "photos": "Photo 10",
      "disposition": "TBD",
      "notes": "Typically conveys with the kitchen. Only remove if the contract excludes it. Typically conveys."
    },
    {
      "id": "FIXTURE-005",
      "section": "fixture / conveyance",
      "name": "Built-in gas cooktop",
      "category": "Appliances",
      "room": "Kitchen",
      "description": "Stainless gas cooktop (about five burners) set into the kitchen counter, with the oven/cabinet space below.",
      "photos": "Photo 10",
      "disposition": "TBD",
      "notes": "Typically conveys. Confirm there is no separate range or wall oven elsewhere that was not photographed."
    },
    {
      "id": "FIXTURE-006",
      "section": "fixture / conveyance",
      "name": "Water heater and built-in cabinetry / window blinds",
      "category": "Storage/Misc",
      "room": "Throughout the house",
      "description": "Water heater in the utility room; kitchen, pantry, laundry, and bathroom cabinets and vanities; living-room built-in bookcases; closet and linen wire shelving; cellular/honeycomb blinds in several rooms; bathroom fixtures and glass showers; laundry hanging rod and utility sink. These are house features, not cleanout items, unless a specific piece is planned for removal.",
      "photos": "Photo 04, Photo 10, Photo 11, Photo 12, Photo 16, Photo 17, Photo 18, Photo 19, Photo 22, Photo 28",
      "disposition": "TBD",
      "notes": "Leave in place unless a listed exclusion or a specific removal plan says otherwise. Standard fixtures — assumed to stay."
    },
    {
      "id": "ITEM-065",
      "section": "itemized",
      "name": "Trek hybrid / road bicycle (wall-mounted)",
      "category": "Fitness/Sports",
      "room": "Garage",
      "description": "Blue-and-black Trek bicycle hung on a Rubbermaid FastTrack wall rack, with a helmet hanging from the frame, a small saddle bag, and a handlebar light. Appears complete and in used, slightly dusty condition.",
      "photos": "Photo 29",
      "disposition": "TBD",
      "notes": "Sell or donate. Easy to list if the drivetrain is sound. The wall rack is in LOT-027."
    },
    {
      "id": "ITEM-066",
      "section": "itemized",
      "name": "Silver step-through hybrid bicycle",
      "category": "Fitness/Sports",
      "room": "Garage",
      "description": "Silver/white step-through (comfort or hybrid) bicycle leaning against the garage wall, with a water-bottle cage. Used condition.",
      "photos": "Photo 29",
      "disposition": "TBD",
      "notes": "Sell or donate. Separate from the wall-mounted Trek."
    },
    {
      "id": "ITEM-067",
      "section": "itemized",
      "name": "Additional dark bicycle (leaning)",
      "category": "Fitness/Sports",
      "room": "Garage",
      "description": "A darker bicycle appears to be leaning behind or alongside the silver step-through (dark handlebars, frame, and pedal are visible). It is partly obscured, so the brand and exact condition are not confirmed.",
      "photos": "Photo 29",
      "disposition": "TBD",
      "notes": "Confirm it is a third bicycle before listing. Sell or donate if complete. See the closer-look list."
    },
    {
      "id": "ITEM-068",
      "section": "itemized",
      "name": "Electric cart-style pressure washer",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Black wheeled electric pressure washer with an induction-motor base, onboard detergent tank, coiled hose, and a wand with a blue trigger handle. Used but appears complete. Brand marking is only partly legible.",
      "photos": "Photo 29",
      "disposition": "TBD",
      "notes": "Sellable if it runs; otherwise haul. Drain water before a move or storage."
    },
    {
      "id": "ITEM-069",
      "section": "itemized",
      "name": "RYOBI 10-inch portable table saw on stand",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Gray-and-yellow RYOBI 10-inch portable table saw mounted on a white RYOBI stand, with fence and blade guard in place. Used, dusty shop condition, looks complete.",
      "photos": "Photo 30",
      "disposition": "TBD",
      "notes": "Among the easier garage items to sell. Test before listing. Needs two people or a dolly to move with the stand."
    },
    {
      "id": "ITEM-070",
      "section": "itemized",
      "name": "Yellow portable air compressor",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Yellow horizontal-tank portable air compressor on casters, sitting next to the table saw. Brand lettering on the tank is only partly legible. Used shop condition.",
      "photos": "Photo 30",
      "disposition": "TBD",
      "notes": "Sell if it builds pressure; otherwise haul (tanks should not be discarded casually). Distinct from the red shop vac beside it."
    },
    {
      "id": "ITEM-071",
      "section": "itemized",
      "name": "20-inch electric snowblower",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Blue-and-black single-stage electric snow thrower, marked 20-inch, on two wheels, parked in the garage corner. Used condition; exact voltage/brand not fully readable (80-volt class appearance).",
      "photos": "Photo 29, Photo 30",
      "disposition": "TBD",
      "notes": "Sell or donate in season; otherwise haul. Confirm whether a battery is stored with it."
    },
    {
      "id": "ITEM-072",
      "section": "itemized",
      "name": "Green walk-behind lawn mower",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Green walk-behind mower (rear-bag or similar style) tucked in the garage corner by fertilizer bags. Dusty and used; deck and brand are only partly visible.",
      "photos": "Photo 32",
      "disposition": "TBD",
      "notes": "Sell if it starts and the deck is sound; otherwise haul. Drain fuel before a move. Fertilizer bags next to it are in LOT-026."
    },
    {
      "id": "ITEM-073",
      "section": "itemized",
      "name": "Red fiberglass extension ladder",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Red fiberglass extension ladder standing vertically against the back garage wall (Werner-style appearance), used shop condition.",
      "photos": "Photo 29",
      "disposition": "TBD",
      "notes": "Sell or donate. Distinct from the aluminum ladder lying against the house foundation (ITEM-074). Check the rope, rungs, and feet before listing."
    },
    {
      "id": "ITEM-074",
      "section": "itemized",
      "name": "Aluminum extension ladder (against the foundation)",
      "category": "Tools/Garage",
      "room": "Side yard, against the house foundation",
      "description": "White/silver aluminum extension ladder with orange end caps, lying in the leaf mulch along the painted brick foundation under a basement window. Weathered and leaf-covered; appears to be a usable extension ladder left outdoors.",
      "photos": "Photo 37",
      "disposition": "TBD",
      "notes": "Sell, donate, or haul depending on rail and rung condition after it is cleaned up. Do not leave it on the foundation at turnover."
    },
    {
      "id": "ITEM-075",
      "section": "itemized",
      "name": "Backyard paver-patio furniture set",
      "category": "Outdoor/Patio",
      "room": "Backyard paver patio",
      "description": "Patio grouping on and beside the paver patio: two matching gray wicker-look chairs with black frames; a matching gray wicker loveseat/bench; at least one gray Adirondack chair (a second may be behind the blue bin); one weathered white slat lounge chair, tipped and worn; a dark rectangular coffee table; a small folding side table; and a closed gray market umbrella on a heavy square base. Furniture is used and seasonally weathered. The paver patio, masonry fire pit, raised beds, fence, and planted hedges convey with the house (see fixtures).",
      "photos": "Photo 33",
      "disposition": "TBD",
      "notes": "Sell or donate as a set, or split the better gray wicker pieces from the worn slat chair. Distinct from the rear-deck set (ITEM-026). The built-in fire pit stays."
    },
    {
      "id": "ITEM-076",
      "section": "itemized",
      "name": "Portable fire bowl",
      "category": "Outdoor/Patio",
      "room": "Backyard paver patio",
      "description": "Small black metal fire bowl or portable fire pit on legs (Fire Sense or similar class) sitting on the pavers, separate from the built-in masonry fire pit.",
      "photos": "Photo 33",
      "disposition": "TBD",
      "notes": "Sell, donate, or haul. Do not confuse with the masonry fire pit, which is hardscape and stays."
    },
    {
      "id": "ITEM-077",
      "section": "itemized",
      "name": "Rear-deck gas grill",
      "category": "Outdoor/Patio",
      "room": "Rear wood deck",
      "description": "Stainless-and-gray gas grill with the lid closed, standing on the rear deck beside the sliding door and railing. Appears to be a typical cart-style gas grill and is the attached/outdoor gas grill described as a contract exclusion that the seller may remove.",
      "photos": "Photo 34",
      "disposition": "TBD",
      "notes": "Contract exclusion: the seller may remove this. Suggested options are take, sell, or haul — not assumed to convey. Confirm hookup and whether a tank or hard line is involved before disconnecting. The deck itself stays."
    },
    {
      "id": "ITEM-078",
      "section": "itemized",
      "name": "UniFi access point (garage)",
      "category": "Electronics",
      "room": "Garage, on the wall near the EV charger",
      "description": "White Ubiquiti UniFi wireless access point mounted on the garage wall beside the Tesla Wall Connector, with a visible 'U' logo. This is removable network equipment, not a house fixture under ¶7.",
      "photos": "Photo 32",
      "disposition": "TBD",
      "notes": "Take or remove and factory-reset with the rest of the 909 network gear. Do not leave it configured for a new occupant unless that is a deliberate handoff. Not the same item as the Tesla charger."
    },
    {
      "id": "LOT-023",
      "section": "grouped lot",
      "name": "Garage long-handled yard and snow tools",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Assorted long-handled tools on wall racks and in corners: a leaf rake, an orange snow pusher/shovel, additional shovels, a push broom, loppers or similar long cutters with colored handles, and other rakes and poles.",
      "photos": "Photo 30, Photo 31",
      "disposition": "TBD",
      "notes": "Donate as a yard-tool lot, or haul anything with broken handles. Individually under the value threshold; useful as a group."
    },
    {
      "id": "LOT-024",
      "section": "grouped lot",
      "name": "Garage tool cases and small power tools",
      "category": "Tools/Garage",
      "room": "Garage, on the black wire shelves",
      "description": "Kobalt hard case, a gray Craftsman toolbox, a silver toolbox, an orange Black+Decker-style leaf blower on the top shelf, a green/gray compact power tool (jigsaw or similar), plus brushes, gloves, and other small hand tools on the shelves.",
      "photos": "Photo 31",
      "disposition": "TBD",
      "notes": "Open the cases before a pickup — they may hold more valuable tools. Sell or donate useful tools; haul empties and broken pieces. The shelving itself is LOT-025."
    },
    {
      "id": "LOT-025",
      "section": "grouped lot",
      "name": "Black wire shelving units in the garage",
      "category": "Storage/Misc",
      "room": "Garage",
      "description": "Tall black wire shelving (about two bay widths near the side door, plus a narrower rack by the window) used to hold tools, cords, and supplies.",
      "photos": "Photo 31, Photo 32",
      "disposition": "TBD",
      "notes": "Donate or sell the empty racks after they are cleared. Confirm they are freestanding and not screwed in as built-ins. The white wood shelves along the other wall may be built-in; see fixtures/closer look."
    },
    {
      "id": "LOT-026",
      "section": "grouped lot",
      "name": "Garage chemicals, fuel, fertilizer, and consumables",
      "category": "Storage/Misc",
      "room": "Garage, on the white wood shelves and floor",
      "description": "Motor-oil and other automotive bottles, a red plastic gas can, a small green fuel or propane canister, spray bottles, a grass-seed bag, Scotts-style lawn fertilizer bags (including a 'Step' bag), white jugs, a bag of ice melt or similar, paper towels, and coiled orange extension cords on the window-side rack.",
      "photos": "Photo 32",
      "disposition": "TBD",
      "notes": "Do not leave open fuel or chemicals at turnover. Take usable product, or dispose of it properly — this is not a standard donate/haul pile. Extension cords can be donated or sold with the tool lot."
    },
    {
      "id": "LOT-027",
      "section": "grouped lot",
      "name": "Garage hanging miscellany and bike racks",
      "category": "Storage/Misc",
      "room": "Garage",
      "description": "Folding camp or beach chairs (including a floral/blue pair and a blue chair) hung on a wall rack, hanging black bags or soft cases, a white tubular frame or sled-like item, and Rubbermaid FastTrack horizontal bike racks (one in use, one mostly empty).",
      "photos": "Photo 29, Photo 30",
      "disposition": "TBD",
      "notes": "Donate the chairs and racks, or haul worn bags. The FastTrack rails are removable personal property, not garage fixtures."
    },
    {
      "id": "LOT-028",
      "section": "grouped lot",
      "name": "Garage cooler, shop vac, and utility items",
      "category": "Tools/Garage",
      "room": "Garage",
      "description": "Green Coleman cooler, a red shop vacuum, a folding red-and-black hand truck or luggage cart, a galvanized metal can, a blue 'Do It Right' bucket, and similar utility items on the floor.",
      "photos": "Photo 30, Photo 31",
      "disposition": "TBD",
      "notes": "Donate or sell the cooler, vac (if it runs), and hand truck. Haul cracked plastic. The yellow machine next to the vac is the air compressor (ITEM-070), not a vac."
    },
    {
      "id": "LOT-029",
      "section": "grouped lot",
      "name": "Under-deck garden accessories",
      "category": "Outdoor/Patio",
      "room": "Under the rear deck",
      "description": "Brown wicker-look hose-reel cabinet with a crank handle and a black garden hose, a galvanized watering can, a white tank pump sprayer, a black metal rolling stand, and a green saucer or lid, all stored on the brick under the deck. The deck structure and brick paving stay with the house.",
      "photos": "Photo 35",
      "disposition": "TBD",
      "notes": "Donate or haul as a garden lot. The hose-reel box is the most useful piece in the group. This is a garden hose, not the in-ground sprinkler system."
    },
    {
      "id": "LOT-030",
      "section": "grouped lot",
      "name": "Potted plants and solar path light at the rear walk",
      "category": "Outdoor/Patio",
      "room": "Rear walk, at the foot of the deck",
      "description": "Two container plants in pots (one gray, one blue) with mixed live and spent growth, plus a small stake-style solar path light in the mulch. These are container plants and a removable light, not planted vegetation or installed light fixtures.",
      "photos": "Photo 34",
      "disposition": "TBD",
      "notes": "Take, gift, or donate the pots; discard spent plants if not worth keeping. The in-ground shrubs and the eave/porch light fixtures stay with the house."
    },
    {
      "id": "LOT-031",
      "section": "grouped lot",
      "name": "Under-porch scrap and debris",
      "category": "Storage/Misc",
      "room": "Under the painted porch stairs (rear/side walk)",
      "description": "Loose scrap under the porch: leftover bricks and broken masonry, scrap wood, a terracotta pot fragment, and other debris in the leaves. Installed concrete walks, porch structure, and in-place brick are hardscape and stay. A thin blue line or cable is also visible under the porch (see fixtures/closer look — do not treat it as a neighbor telecom drop).",
      "photos": "Photo 36",
      "disposition": "TBD",
      "notes": "Haul the loose debris so the porch underside is left reasonably clean. Do not pull installed walks or structure. Confirm what the blue line is before cutting it."
    },
    {
      "id": "LOT-032",
      "section": "grouped lot",
      "name": "Backyard patio loose accessories",
      "category": "Outdoor/Patio",
      "room": "Backyard paver patio",
      "description": "Blue storage bin or cooler, a long metal pole leaning across the patio, a broom or similar handled tool, and a short coiled hose or cable on the pavers.",
      "photos": "Photo 33",
      "disposition": "TBD",
      "notes": "Donate or haul. Low value; clear them with the patio furniture so the hardscape can be left clean."
    },
    {
      "id": "FIXTURE-007",
      "section": "fixture / conveyance",
      "name": "Tesla Wall Connector (hardwired in the garage)",
      "category": "Electronics",
      "room": "Garage wall",
      "description": "White Tesla Wall Connector EV charger, hardwired with conduit and a junction box, showing a green status light (powered) at the time of the photo. A UniFi access point is mounted beside it but is listed separately as removable equipment (ITEM-078). Seller decision December 2, 2026: this charger stays with the house and is not a disposal item.",
      "photos": "Photo 29, Photo 32",
      "disposition": "keep/conveys",
      "notes": "Seller decision December 2, 2026: the Tesla Wall Connector stays with the house (conveys) and is not for disposal. Because ¶7 does not name EV chargers, this should be confirmed in writing with attorney Barbara Canning. One hardwired unit was photographed in the garage; the same stay decision applies to the Tesla Wall Connector(s) at the property."
    },
    {
      "id": "FIXTURE-008",
      "section": "fixture / conveyance",
      "name": "Exterior hardscape, planted vegetation, and light fixtures",
      "category": "Outdoor/Patio",
      "room": "Rear deck, backyard patio, walks, and yards",
      "description": "Items that stay with the house under the as-is contract and ¶7, as seen in the new exterior photos: the rear wood deck, stairs, railings, and lattice; the paver patio; the built-in masonry block fire pit; wooden raised garden beds; fences; concrete walks and steps; in-ground planted trees, shrubs, and hedges; and installed exterior light fixtures (eave floods and a porch coach light). Storms and screens, the video doorbell, the garage door opener and remotes, and the sump pump also stay under ¶7 even though they are not the subject of these new photos. An outdoor shed and a playset are contract exclusions the seller may remove, but neither is visible in the new photos.",
      "photos": "Photo 33, Photo 34, Photo 35, Photo 36, Photo 37",
      "disposition": "TBD",
      "notes": "Keep/conveys. Do not add these to gift/donate/sell/haul lots. Loose patio furniture, the portable fire bowl, the deck grill, potted plants, and debris are listed separately as personal property."
    },
    {
      "id": "FIXTURE-009",
      "section": "fixture / conveyance",
      "name": "Possible sprinkler or invisible-fence wiring (confirm)",
      "category": "Outdoor/Patio",
      "room": "Under the porch and yard (not fully visible)",
      "description": "A thin blue line or cable is visible in the debris under the porch. The in-ground sprinkler system and an invisible fence are contract exclusions the seller may remove, but neither system is clearly photographed as a complete installation. Neighbor telecom drop lines are not part of this catalog and should not be listed or disturbed.",
      "photos": "Photo 36",
      "disposition": "TBD",
      "notes": "Confirm what the line is before cutting or leaving it. If it is the sprinkler system or an invisible fence, the seller may remove it under the contract exclusions. If it is something else, leave it in place unless it is clearly debris. Do not treat neighbor telecom drops as a lot."
    }
  ],
  "needs_closer_look": [
    {
      "topic": "Conveyance of major appliances and the living-room TV",
      "detail": "The LG washer and dryer (ITEM-028/029), wall-mounted TV (ITEM-010), dishwasher, gas cooktop, through-wall HVAC unit, chandelier, and ceiling fans all need a yes/no on whether they stay with the house. The laundry pair is an LG set, not a Maytag set.",
      "photos": "Photo 04, Photo 10, Photo 12"
    },
    {
      "topic": "Guitar or other instrument in the hard case",
      "detail": "ITEM-052 is a closed black hard case in the den closet. It was not opened in the album, so it is unknown whether an instrument is inside.",
      "photos": "Photo 24"
    },
    {
      "topic": "Canon box and camera bag",
      "detail": "The den closet has a Canon carton and a grey camera-style bag (LOT-018). Contents were not visible — could be a camera, accessories, ink, or empty packaging.",
      "photos": "Photo 24"
    },
    {
      "topic": "Rear-deck patio set only seen through glass",
      "detail": "ITEM-026 was photographed through the sliding door, not from the deck. Chair count, condition, and whether everything on the deck is in scope should be confirmed with a closer look.",
      "photos": "Photo 09"
    },
    {
      "topic": "Object behind the Schwinn elliptical",
      "detail": "A tall pale column stands behind the elliptical. It may be a tower fan, a heater, a speaker, or a cover. It is not clearly identified.",
      "photos": "Photo 13"
    },
    {
      "topic": "Possible second vacuum in the basement rec room",
      "detail": "A dark object near the closet doors and ironing board in photo 14 may be another vacuum (or a hose/attachment, or part of the elliptical). Worth a second look before the haul.",
      "photos": "Photo 14"
    },
    {
      "topic": "Front-closet stick vacuum and black stand",
      "detail": "The slim red-and-black tool in the front closet looks like a stick vacuum or floor cleaner, and there is a black tripod or stand with it. Brands and function were not fully readable.",
      "photos": "Photo 03"
    },
    {
      "topic": "Computer under the standing desk",
      "detail": "Cables, a power strip, and a dark panel are under the Flexispot-style desk. It is unclear whether a PC, a dock, or only a cable tray is mounted there.",
      "photos": "Photo 21"
    },
    {
      "topic": "Closed drawers, bins, and cardboard boxes",
      "detail": "Dresser and desk drawers, plastic bins, the storage ottoman, Home Depot cartons in the living room, and several open or closed boxes were not unpacked in the album. The catalog covers what is visible; hidden contents will need a pass on site.",
      "photos": "Photo 04, Photo 08, Photo 09, Photo 15, Photo 24, Photo 27"
    },
    {
      "topic": "Board game with 'USA' on the lid",
      "detail": "One basement game title was only partly legible. Ticket to Ride is clear; the USA game and the rest of the stack should be flipped and listed if you sell the lot.",
      "photos": "Photo 13"
    },
    {
      "topic": "Wood-framed basement bathroom mirror",
      "detail": "The dark wood mirror may be a hung decorative mirror or part of the vanity installation. Confirm before removing it.",
      "photos": "Photo 16"
    },
    {
      "topic": "Hall rug extent and mattress conditions",
      "detail": "The hallway rug is only visible at the linen-closet door, and mattresses on both upstairs beds were not inspected for stains or type (innerspring vs. foam).",
      "photos": "Photo 18, Photo 25, Photo 28"
    },
    {
      "topic": "Possible third bicycle in the garage",
      "detail": "A darker bicycle appears to be leaning behind the silver step-through in Photo 29 (ITEM-067). Brand and completeness are not confirmed.",
      "photos": "Photo 29"
    },
    {
      "topic": "Blue line under the porch",
      "detail": "A thin blue line or cable runs through the underside of the porch. It may be irrigation, invisible-fence wire, or something else. Confirm before cutting. Do not disturb neighbor telecom drops.",
      "photos": "Photo 36"
    },
    {
      "topic": "White wood garage shelves",
      "detail": "The white wood shelving along the garage wall may be built-in. Confirm whether the shelves stay; the contents do not convey.",
      "photos": "Photo 32"
    },
    {
      "topic": "Outdoor shed and playset not in the new photos",
      "detail": "The contract lets the seller remove an outdoor shed and a playset. Neither is visible in the nine new exterior photos. If they exist elsewhere on the property, they still need a disposition.",
      "photos": ""
    },
    {
      "topic": "Snowblower battery and exact model",
      "detail": "The 20-inch electric snowblower looks like an 80-volt-class machine, but the brand and whether a battery is stored with it were not fully readable.",
      "photos": "Photo 29, Photo 30"
    },
    {
      "topic": "Yellow air compressor brand",
      "detail": "The yellow portable compressor sits next to the RYOBI saw; tank lettering was only partly legible.",
      "photos": "Photo 30"
    },
    {
      "topic": "Gas grill hookup",
      "detail": "The rear-deck grill appears to be a cart-style gas grill and is treated as the attached gas grill the seller may remove. Confirm whether it is on a tank or a hard line before disconnecting.",
      "photos": "Photo 34"
    },
    {
      "topic": "Second Adirondack chair",
      "detail": "At least one gray Adirondack is clear on the backyard patio; a second chair may be behind or under the blue bin.",
      "photos": "Photo 33"
    }
  ]
};

export default catalogSeed;
