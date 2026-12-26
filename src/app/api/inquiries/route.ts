import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEFAULT_WA = "085765363475";

export async function GET() {
  try {
    const items = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: false, error: "Gagal memuat log kontak" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { channel?: string; phone?: string };
    const channel = body.channel === "copy" ? "copy" : "whatsapp";
    const phone =
      typeof body.phone === "string" && body.phone.trim() ? body.phone.trim() : DEFAULT_WA;

    const record = await prisma.contactInquiry.create({
      data: { channel, phone },
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Gagal menyimpan log kontak" }, { status: 500 });
  }
}
