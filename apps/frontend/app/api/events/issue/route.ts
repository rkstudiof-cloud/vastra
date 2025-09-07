import { NextResponse } from "next/server";
import { insertEvent } from "@/lib/bq";

/**
 * GET: inserts a tiny dummy "Issue" event if BigQuery is configured.
 * POST: you can send a JSON body to insert a custom event later.
 */
export async function GET() {
  const res = await insertEvent({
    event_type: "Issue",
    scope: "dev",
    at: new Date().toISOString(),
    payload: { hello: "world" }
  });
  return NextResponse.json(res);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const res = await insertEvent({
    event_type: body.event_type ?? "Custom",
    scope: body.scope ?? "dev",
    at: new Date().toISOString(),
    payload: body.payload ?? {}
  });
  return NextResponse.json(res);
}
