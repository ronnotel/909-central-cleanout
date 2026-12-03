export const DISPOSITIONS = [
  "gift",
  "donate",
  "sell",
  "haul",
  "keep",
  "convey",
  "TBD",
] as const;

export type Disposition = (typeof DISPOSITIONS)[number];

/** Display labels for filters, pills, and editors. */
export const DISPOSITION_LABELS: Record<Disposition, string> = {
  gift: "Gift",
  donate: "Donate",
  sell: "Sell",
  haul: "Haul",
  keep: "Keep",
  convey: "Convey",
  TBD: "TBD",
};

export function dispositionLabel(value: string): string {
  if ((DISPOSITIONS as readonly string[]).includes(value)) {
    return DISPOSITION_LABELS[value as Disposition];
  }
  return value;
}

export const STATUSES = ["open", "in progress", "done"] as const;
export type LotStatus = (typeof STATUSES)[number];

export type CatalogItem = {
  id: string;
  section: string;
  name: string;
  category: string;
  room: string;
  description: string;
  photos: string;
  disposition: string;
  notes: string;
};

export type InventoryMeta = {
  title: string;
  property: string;
  purpose: string;
  album_title: string;
  album_url: string;
  photos_in_album: number;
  videos_in_album?: number;
  captions_in_album?: number;
  photos_taken?: string;
  threshold?: string;
  disposition_values: string[];
  counts: Record<string, number>;
  contract_notes?: Record<string, unknown>;
  [key: string]: unknown;
};

export type InventoryFile = {
  meta: InventoryMeta;
  items: CatalogItem[];
  needs_closer_look: { topic: string; detail: string; photos: string }[];
};

export type LotStateRow = {
  item_id: string;
  disposition: string;
  status: string;
  assignee: string;
  due_note: string;
  resolution_note: string;
  updated_at: string;
  updated_by: string;
};

export type LotView = CatalogItem & {
  seedDisposition: string;
  status: LotStatus;
  assignee: string;
  dueNote: string;
  resolutionNote: string;
  updatedAt: string | null;
  updatedBy: string;
  photoList: string[];
};

export type ProgressStats = {
  total: number;
  byStatus: Record<string, number>;
  byDisposition: Record<string, number>;
  assigned: number;
  closingDate: string;
  daysRemaining: number;
};
