"use client";
import { useEffect, useState } from "react";

export default function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const res = await fetch("/api/v1/todos");
    const data = await res.json();
    setTodos(data);
  }

  async function add() {
    if (!title.trim()) return;
    const res = await fetch("/api/v1/todos", {
      method: "POST",
      body: JSON.stringify({ title }),
      headers: { "Content-Type": "application/json" },
    });
    const created = await res.json();
    setTodos([created, ...todos]);
    setTitle("");
  }

  async function toggle(todo) {
    const res = await fetch("/api/v1/todos", {
      method: "PUT",
      body: JSON.stringify({ _id: todo._id, updates: { done: !todo.done } }),
      headers: { "Content-Type": "application/json" },
    });
    const updated = await res.json();
    setTodos(todos.map((t) => (t._id === updated._id ? updated : t)));
  }

  async function remove(id) {
    if (!confirm("Delete todo?")) return;
    await fetch("/api/v1/todos", { method: "DELETE", body: JSON.stringify({ _id: id }), headers: { "Content-Type": "application/json" } });
    setTodos(todos.filter((t) => t._id !== id));
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New todo..." className="flex-1 px-3 py-2 rounded bg-white/5 text-white" />
        <button onClick={add} className="px-3 py-2 rounded bg-white text-black">Add</button>
      </div>

      <ul className="space-y-2 max-h-64 overflow-auto">
        {todos.map((t) => (
          <li key={t._id} className="flex items-center justify-between p-3 rounded bg-black/60 border border-white/6">
            <div className="flex items-center gap-3">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
              <div className={`${t.done ? "line-through opacity-60" : ""}`}>{t.title}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs opacity-60">{new Date(t.createdAt).toLocaleDateString()}</div>
              <button onClick={() => remove(t._id)} className="text-xs text-red-400">Delete</button>
            </div>
          </li>
        ))}
        {todos.length === 0 && <div className="text-sm opacity-60">No todos yet</div>}
      </ul>
    </div>
  );
}
