import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function isRecordNotFound(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2025";
}

// PATCH /api/admin/messages/[id] — toggle read status
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = params.id;
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const body = await request.json();
  const read = typeof body.read === "boolean" ? body.read : true;

  try {
    const updated = await prisma.message.update({
      where: { id },
      data: { read },
    });
    return NextResponse.json(updated);
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }
    throw error;
  }

}

// DELETE /api/admin/messages/[id] — delete a message
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = params.id;
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    await prisma.message.delete({ where: { id } });
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }
    throw error;
  }

  return NextResponse.json({ success: true });
}
