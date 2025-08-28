import connectDB from "@/lib/mongodb";
import Note from "@/lib/models/Note";

export async function GET() {
  await connectDB();
  const notes = await Note.find().sort({ createdAt: -1 }).lean();
  return new Response(JSON.stringify(notes), { status: 200 });
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();
  if (!body.content && !body.title) return new Response(JSON.stringify({ error: "Empty note" }), { status: 400 });
  const note = await Note.create({ title: body.title || "", content: body.content || "" });
  return new Response(JSON.stringify(note), { status: 201 });
}

export async function PUT(req) {
  await connectDB();
  const body = await req.json();
  const { _id, updates } = body;
  if (!_id) return new Response(JSON.stringify({ error: "Missing _id" }), { status: 400 });
  const updated = await Note.findByIdAndUpdate(_id, updates, { new: true });
  return new Response(JSON.stringify(updated), { status: 200 });
}

export async function DELETE(req) {
  await connectDB();
  const body = await req.json();
  const { _id } = body;
  if (!_id) return new Response(JSON.stringify({ error: "Missing _id" }), { status: 400 });
  await Note.findByIdAndDelete(_id);
  return new Response(JSON.stringify({ success: true }), { status: 200 });
}
