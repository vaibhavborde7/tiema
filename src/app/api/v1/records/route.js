import connectDB from "@/lib/mongodb";
import TimerRecord from "@/lib/models/TimerRecord";

/**
 * records route: GET returns summary metrics (today/week totals and counts)
 */

function startOfDay(dt = new Date()) {
  const d = new Date(dt);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfWeek(dt = new Date()) {
  const d = new Date(dt);
  const day = d.getDay(); // 0..6
  const diff = d.getDate() - day; // back to Sunday
  const s = new Date(d.setDate(diff));
  s.setHours(0, 0, 0, 0);
  return s;
}

export async function GET() {
  await connectDB();
  const todayStart = startOfDay();
  const weekStart = startOfWeek();

  const matchToday = { createdAt: { $gte: todayStart } };
  const matchWeek = { createdAt: { $gte: weekStart } };

  const [todayAgg, weekAgg, totalAgg] = await Promise.all([
    TimerRecord.aggregate([
      { $match: matchToday },
      { $group: { _id: "$type", totalSec: { $sum: "$durationSec" }, count: { $sum: 1 } } },
    ]),
    TimerRecord.aggregate([
      { $match: matchWeek },
      { $group: { _id: "$type", totalSec: { $sum: "$durationSec" }, count: { $sum: 1 } } },
    ]),
    TimerRecord.aggregate([
      { $group: { _id: "$type", totalSec: { $sum: "$durationSec" }, count: { $sum: 1 } } },
    ]),
  ]);

  const format = (arr) =>
    arr.reduce((acc, cur) => {
      acc[cur._id] = { totalSec: cur.totalSec, count: cur.count };
      return acc;
    }, {});

  const result = {
    today: format(todayAgg),
    week: format(weekAgg),
    all: format(totalAgg),
  };

  return new Response(JSON.stringify(result), { status: 200 });
}
