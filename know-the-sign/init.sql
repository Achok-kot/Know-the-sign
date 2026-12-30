CREATE TABLE IF NOT EXISTS checks (
  id        SERIAL PRIMARY KEY,
  level     CHAR(1)      NOT NULL CHECK (level IN ('g','y','r')),
  signs     TEXT[]       NOT NULL DEFAULT '{}',
  county    TEXT         NOT NULL DEFAULT '',
  lang      TEXT         NOT NULL DEFAULT 'en',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
