import connectDB from "@/lib/mongodb";
import TimerRecord from "@/lib/models/TimerRecord";

/**
 * timers route: POST to save a completed timer record
 * GET returns recent timer records
 */

export async function GET() {
  await connectDB();
  const items = await TimerRecord.find().sort({ createdAt: -1 }).limit(200).lean();
  return new Response(JSON.stringify(items), { status: 200 });
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const { type, startedAt, endedAt, durationSec, meta } = body;
  if (!type || !durationSec) return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
  const rec = await TimerRecord.create({
    type,
    startedAt: startedAt ? new Date(startedAt) : new Date(),
    endedAt: endedAt ? new Date(endedAt) : new Date(),
    durationSec,
    meta: meta || {},
  });
  return new Response(JSON.stringify(rec), { status: 201 });
}
