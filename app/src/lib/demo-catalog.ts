import "server-only";

import type { InventoryFile } from "./types";

/**
 * Anonymous sample catalog for empty databases / Cursor publish preview.
 * Real household inventory is NOT shipped in this app folder — seed it into
 * the database from the repo-root inventory.json via scripts outside `app/`.
 */
const demoCatalog: InventoryFile = {
  meta: {
    title: "Sample cleanout board",
    property: "Sample property",
    purpose: "Demo data for preview builds. Replace by seeding the database.",
    album_title: "Sample album",
    album_url: "https://photos.app.goo.gl/79kGnbZpB2TvTss19",
    photos_in_album: 37,
    disposition_values: ["gift", "donate", "sell", "haul", "keep/conveys", "TBD"],
    counts: {
      itemized_items: 3,
      grouped_lots: 1,
      fixture_entries: 1,
      photos: 37,
      videos: 0,
    },
  },
  items: [
    {
      id: "DEMO-001",
      section: "itemized",
      name: "Sample sofa",
      category: "Furniture",
      room: "Living room",
      description: "Demo item only — not a real household piece.",
      photos: "Photo 01, Photo 04",
      disposition: "TBD",
      notes: "Replace demo seed with a database load from inventory.json.",
    },
    {
      id: "DEMO-002",
      section: "itemized",
      name: "Sample desk lamp",
      category: "Lighting",
      room: "Office",
      description: "Demo item only.",
      photos: "Photo 18",
      disposition: "TBD",
      notes: "",
    },
    {
      id: "DEMO-003",
      section: "itemized",
      name: "Sample bicycle",
      category: "Fitness/Sports",
      room: "Garage",
      description: "Demo item only.",
      photos: "Photo 29",
      disposition: "TBD",
      notes: "",
    },
    {
      id: "DEMO-LOT-001",
      section: "grouped lot",
      name: "Sample misc lot",
      category: "Storage/Misc",
      room: "Basement",
      description: "Demo grouped lot only.",
      photos: "Photo 25",
      disposition: "TBD",
      notes: "",
    },
    {
      id: "DEMO-FIX-001",
      section: "fixture / conveyance",
      name: "Sample light fixture",
      category: "Lighting",
      room: "Hall",
      description: "Demo fixture row only.",
      photos: "Photo 12",
      disposition: "keep/conveys",
      notes: "Demo conveyance example.",
    },
  ],
  needs_closer_look: [
    {
      topic: "Demo checklist item",
      detail: "This preview uses sample lots. Seed the real catalog into the database for production.",
      photos: "",
    },
  ],
};

export default demoCatalog;
