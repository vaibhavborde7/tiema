"use client";
import { useEffect, useRef, useState } from "react";

export default function PomodoroTimer() {
  const DEFAULT_WORK = 25;
  const DEFAULT_BREAK = 5;

  const [workMin, setWorkMin] = useState(DEFAULT_WORK);
  const [breakMin, setBreakMin] = useState(DEFAULT_BREAK);
  const [mode, setMode] = useState("work"); // work | break
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_WORK * 60);
  const timerRef = useRef(null);

  useEffect(() => {
    setSecondsLeft((mode === "work" ? workMin : breakMin) * 60);
  }, [workMin, breakMin, mode]);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            const next = mode === "work" ? "break" : "work";
            setMode(next);
            return (next === "work" ? workMin : breakMin) * 60;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running, mode, workMin, breakMin]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  async function saveRecord() {
    // Save current cycle as a record (duration = full workMin length)
    const durationSec = workMin * 60;
    await fetch("/api/v1/timers", {
      method: "POST",
      body: JSON.stringify({
        type: "pomodoro",
        startedAt: new Date().toISOString(),
        endedAt: new Date().toISOString(),
        durationSec,
        meta: { modeAtSave: mode },
      }),
      headers: { "Content-Type": "application/json" },
    });
    // small visual feedback: flash
    alert("Pomodoro record saved");
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-xs opacity-70">Mode: {mode}</div>
      <div className="text-6xl font-mono">{mm}:{ss}</div>

      <div className="flex gap-2">
        <button
          onClick={() => setRunning(!running)}
          className="px-4 py-2 rounded-lg bg-white text-black font-medium shadow-sm"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setMode("work");
            setSecondsLeft(workMin * 60);
          }}
          className="px-4 py-2 rounded-lg border border-white/20 text-white"
        >
          Reset
        </button>
        <button
          onClick={saveRecord}
          className="px-4 py-2 rounded-lg bg-purple-600 text-white"
        >
          Save
        </button>
      </div>

      <div className="flex items-center gap-2 mt-3 text-sm opacity-80">
        <label className="flex items-center gap-2">
          Work
          <input
            type="number"
            min={1}
            value={workMin}
            onChange={(e) => setWorkMin(Number(e.target.value) || DEFAULT_WORK)}
            className="w-16 px-2 py-1 rounded bg-white/5 text-white"
          />
          min
        </label>

        <label className="flex items-center gap-2">
          Break
          <input
            type="number"
            min={1}
            value={breakMin}
            onChange={(e) => setBreakMin(Number(e.target.value) || DEFAULT_BREAK)}
            className="w-12 px-2 py-1 rounded bg-white/5 text-white"
          />
          min
        </label>
      </div>
    </div>
  );
}
