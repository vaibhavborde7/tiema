"use client";
import { useEffect, useState } from "react";

export default function QuickNotes() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const res = await fetch("/api/v1/notes");
    const data = await res.json();
    setNotes(data);
  }

  async function addNote() {
    if (!content.trim()) return;
    const res = await fetch("/api/v1/notes", {
      method: "POST",
      body: JSON.stringify({ title, content }),
      headers: { "Content-Type": "application/json" },
    });
    const saved = await res.json();
    setNotes([saved, ...notes]);
    setContent("");
    setTitle("");
  }

  async function remove(id) {
    if (!confirm("Delete note?")) return;
    await fetch("/api/v1/notes", { method: "DELETE", body: JSON.stringify({ _id: id }), headers: { "Content-Type": "application/json" } });
    setNotes(notes.filter((n) => n._id !== id));
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (optional)" className="flex-1 px-3 py-2 rounded bg-white/5 text-white" />
        <button onClick={addNote} className="px-3 py-2 rounded bg-white text-black">Add</button>
      </div>

      <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} placeholder="Quick note..." className="w-full p-3 rounded bg-white/5 text-white"></textarea>

      <div className="space-y-2 max-h-56 overflow-auto">
        {notes.map((n) => (
          <div key={n._id} className="p-3 rounded bg-black/60 border border-white/6">
            <div className="flex justify-between items-start">
              <div>
                {n.title && <div className="font-semibold">{n.title}</div>}
                <div className="text-sm opacity-80 whitespace-pre-wrap">{n.content}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-xs opacity-60">{new Date(n.createdAt).toLocaleString()}</div>
                <button onClick={() => remove(n._id)} className="text-xs text-red-400">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {notes.length === 0 && <div className="text-sm opacity-60">No notes yet</div>}
      </div>
    </div>
  );
}
