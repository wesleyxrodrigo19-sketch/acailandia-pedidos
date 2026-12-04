CREATE TABLE IF NOT EXISTS system_invoices (
  reference TEXT PRIMARY KEY,
  order_nsu TEXT NOT NULL UNIQUE,
  amount_cents INTEGER NOT NULL CHECK(amount_cents > 0),
  available_on TEXT NOT NULL,
  due_on TEXT NOT NULL,
  checkout_url TEXT,
  checkout_state TEXT NOT NULL DEFAULT 'new',
  transaction_nsu TEXT UNIQUE,
  invoice_slug TEXT,
  paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
