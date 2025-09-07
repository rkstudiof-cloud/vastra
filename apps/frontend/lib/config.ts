export const config = {
  bq: {
    projectId: process.env.BQ_PROJECT_ID || "",
    dataset: process.env.BQ_DATASET || "frono",
    tableEvents: process.env.BQ_EVENTS_TABLE || "events",
  }
};
