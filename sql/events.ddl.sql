CREATE TABLE IF NOT EXISTS `round-kit-450201-r9.frono.events` (
  event_id STRING DEFAULT GENERATE_UUID(),
  event_type STRING,                 -- Issue, ReturnGood, POCreate, GRNPost, Payment, etc.
  scope STRING,                      -- dev|prod or other partition key
  at TIMESTAMP,                      -- event time
  payload JSON,                      -- flexible payload; we'll shard into typed tables later
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(at)
CLUSTER BY event_type;
