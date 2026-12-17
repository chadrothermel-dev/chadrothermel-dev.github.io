CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  ip TEXT,
  city TEXT,
  region TEXT,
  country TEXT,
  asn_org TEXT,
  browser TEXT,
  os TEXT,
  device TEXT,
  user_agent TEXT,
  referrer TEXT,
  utm_source TEXT,
  path TEXT,
  event_type TEXT,
  screen TEXT
);

CREATE INDEX IF NOT EXISTS idx_visits_created_at ON visits(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_visits_event_type ON visits(event_type);
