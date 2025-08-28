import connectDB from "@/lib/mongodb";
import Todo from "@/lib/models/Todo";

export async function GET() {
  await connectDB();
  const todos = await Todo.find().sort({ createdAt: -1 }).lean();
  return new Response(JSON.stringify(todos), { status: 200 });
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();
  if (!body.title) return new Response(JSON.stringify({ error: "Missing title" }), { status: 400 });
  const todo = await Todo.create({ title: body.title });
  return new Response(JSON.stringify(todo), { status: 201 });
}

export async function PUT(req) {
  await connectDB();
  const body = await req.json();
  const { _id, updates } = body;
  if (!_id) return new Response(JSON.stringify({ error: "Missing _id" }), { status: 400 });
  const updated = await Todo.findByIdAndUpdate(_id, updates, { new: true });
  return new Response(JSON.stringify(updated), { status: 200 });
}

export async function DELETE(req) {
  await connectDB();
  const body = await req.json();
  const { _id } = body;
  if (!_id) return new Response(JSON.stringify({ error: "Missing _id" }), { status: 400 });
  await Todo.findByIdAndDelete(_id);
  return new Response(JSON.stringify({ success: true }), { status: 200 });
}
