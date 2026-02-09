import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const collections = await prisma.collection.findMany({
    where: { userId: session.user.id },
    include: { links: { orderBy: { position: "asc" } } },
    orderBy: { position: "asc" },
  });
  return NextResponse.json(collections);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, emoji = "📁", color = "#E07A5F" } = await req.json();
  if (!name?.trim()) return NextResponse.json({ error: "Name required" }, { status: 400 });

  const maxPos = await prisma.collection.aggregate({ where: { userId: session.user.id }, _max: { position: true } });
  const collection = await prisma.collection.create({
    data: { name: name.trim(), emoji, color, position: (maxPos._max.position ?? -1) + 1, userId: session.user.id },
    include: { links: true },
  });
  return NextResponse.json(collection, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, name, emoji, color, position } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const data: any = {};
  if (name !== undefined) data.name = name.trim();
  if (emoji !== undefined) data.emoji = emoji;
  if (color !== undefined) data.color = color;
  if (position !== undefined) data.position = position;

  const collection = await prisma.collection.update({
    where: { id, userId: session.user.id },
    data,
    include: { links: { orderBy: { position: "asc" } } },
  });
  return NextResponse.json(collection);
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await prisma.collection.delete({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}
