import { BigQuery } from "@google-cloud/bigquery";
import { config } from "./config";

/**
 * In local dev, authenticate via GOOGLE_APPLICATION_CREDENTIALS JSON.
 * On Cloud Run, ADC (service account) will be used without a key.
 */
let _bq: BigQuery | null = null;
export function getBQ(): BigQuery | null {
  try {
    if (_bq) return _bq;
    if (!config.bq.projectId) return null;
    _bq = new BigQuery({ projectId: config.bq.projectId });
    return _bq;
  } catch {
    return null;
  }
}

export async function insertEvent(row: Record<string, unknown>) {
  const bq = getBQ();
  if (!bq) return { ok: false, reason: "BQ not configured" };
  const table = `${config.bq.projectId}.${config.bq.dataset}.${config.bq.tableEvents}`;
  await bq.dataset(config.bq.dataset).table(config.bq.tableEvents).insert([row]);
  return { ok: true };
}
