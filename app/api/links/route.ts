import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { url, title, description, favicon, image, collectionId } = await req.json();
  if (!url?.trim() || !collectionId) return NextResponse.json({ error: "URL and collection required" }, { status: 400 });

  const maxPos = await prisma.link.aggregate({ where: { collectionId }, _max: { position: true } });

  const link = await prisma.link.create({
    data: {
      url: url.trim(),
      title: title || null,
      description: description || null,
      favicon: favicon || null,
      image: image || null,
      position: (maxPos._max.position ?? -1) + 1,
      collectionId,
      userId: session.user.id,
    },
  });
  return NextResponse.json(link, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, url, title, description, collectionId, position } = await req.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const data: any = {};
  if (url !== undefined) data.url = url.trim();
  if (title !== undefined) data.title = title;
  if (description !== undefined) data.description = description;
  if (collectionId !== undefined) data.collectionId = collectionId;
  if (position !== undefined) data.position = position;

  const link = await prisma.link.update({ where: { id, userId: session.user.id }, data });
  return NextResponse.json(link);
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await prisma.link.delete({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}
