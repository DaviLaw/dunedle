CREATE TABLE IF NOT EXISTS daily_solves (
  date TEXT NOT NULL,
  mode TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (date, mode)
);
