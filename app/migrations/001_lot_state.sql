CREATE TABLE IF NOT EXISTS lot_state (
  item_id TEXT PRIMARY KEY,
  disposition TEXT NOT NULL DEFAULT 'TBD',
  status TEXT NOT NULL DEFAULT 'open',
  assignee TEXT NOT NULL DEFAULT '',
  due_note TEXT NOT NULL DEFAULT '',
  resolution_note TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_by TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS lot_state_status_idx ON lot_state (status);
CREATE INDEX IF NOT EXISTS lot_state_disposition_idx ON lot_state (disposition);
CREATE INDEX IF NOT EXISTS lot_state_assignee_idx ON lot_state (assignee);

CREATE TABLE IF NOT EXISTS lot_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  actor TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS lot_events_item_idx ON lot_events (item_id, created_at DESC);
