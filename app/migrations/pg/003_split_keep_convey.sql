-- Split legacy disposition keep/conveys into keep | convey.
-- Existing keep/conveys rows mean "stays with the house" → convey.
-- keep is reserved for seller-takes-to-storage (not auto-assigned here).

UPDATE lot_state
SET disposition = 'convey'
WHERE disposition IN ('keep/conveys', 'keep/convey');

UPDATE catalog_items
SET seed_disposition = 'convey'
WHERE seed_disposition IN ('keep/conveys', 'keep/convey');
