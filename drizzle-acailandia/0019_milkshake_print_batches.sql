CREATE TABLE IF NOT EXISTS milkshake_print_batches (
 order_id TEXT PRIMARY KEY,
 printed_items_json TEXT NOT NULL DEFAULT '[]'
);
