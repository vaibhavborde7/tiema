"use client";
import { useEffect, useState } from "react";

function fmtSec(sec = 0) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h) return `${h}h ${m}m`;
  if (m) return `${m}m ${s}s`;
  return `${s}s`;
}

export default function SummaryDashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetch("/api/v1/records").then((r) => r.json()).then(setSummary);
  }, []);

  if (!summary) return <div className="opacity-60">Loading summary...</div>;

  const types = ["pomodoro", "mocktest", "posttimer"];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3">
        <div className="p-3 rounded bg-black/60 border border-white/6">
          <div className="text-xs opacity-70">Today's time</div>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {types.map((t) => {
              const obj = summary.today?.[t];
              return (
                <div key={t} className="p-2 rounded bg-black/70">
                  <div className="text-sm opacity-70">{t}</div>
                  <div className="text-lg font-semibold">{fmtSec(obj?.totalSec || 0)}</div>
                  <div className="text-xs opacity-60">{obj?.count || 0} sessions</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-3 rounded bg-black/60 border border-white/6">
          <div className="text-xs opacity-70">This week's time</div>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {types.map((t) => {
              const obj = summary.week?.[t];
              return (
                <div key={t} className="p-2 rounded bg-black/70">
                  <div className="text-sm opacity-70">{t}</div>
                  <div className="text-lg font-semibold">{fmtSec(obj?.totalSec || 0)}</div>
                  <div className="text-xs opacity-60">{obj?.count || 0} sessions</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-3 rounded bg-black/60 border border-white/6">
        <div className="text-xs opacity-70">All time</div>
        <div className="mt-2 grid grid-cols-3 gap-3">
          {types.map((t) => {
            const obj = summary.all?.[t];
            return (
              <div key={t} className="p-2 rounded bg-black/70">
                <div className="text-sm opacity-70">{t}</div>
                <div className="text-lg font-semibold">{fmtSec(obj?.totalSec || 0)}</div>
                <div className="text-xs opacity-60">{obj?.count || 0} sessions</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
