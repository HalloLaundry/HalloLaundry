import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function InquiriesAdminPage() {
  let items: Array<{ id: string; phone: string; channel: string; createdAt: Date }> = [];
  let dbError = false;

  try {
    items = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  } catch {
    dbError = true;
  }

  return (
    <main className="relative z-10 mx-auto min-h-screen w-[min(1040px,calc(100%-40px))] py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold tracking-[2.4px] text-[#0759c9] uppercase">
            POSTGRESQL LOG
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#051942]">
            Riwayat Kontak HALLO LAUNDRY
          </h1>
        </div>
        <Link
          href="/"
          className="liquid-chip rounded-full px-5 py-2.5 text-xs font-bold text-[#051942]"
        >
          ← Kembali ke Beranda
        </Link>
      </div>

      <div className="liquid-glass-card rounded-[28px] p-6">
        {dbError ? (
          <p className="text-sm text-[#526682]">
            Database belum terhubung. Periksa <code className="font-mono">DATABASE_URL</code> di{" "}
            <code className="font-mono">.env</code> lalu jalankan{" "}
            <code className="font-mono">npx prisma db push</code>.
          </p>
        ) : items.length === 0 ? (
          <p className="text-sm text-[#526682]">Belum ada log klik WhatsApp atau salin nomor.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#0759c9]/15 text-xs tracking-wider text-[#526682] uppercase">
                  <th className="py-3 pr-4">Kanal</th>
                  <th className="py-3 pr-4">Nomor</th>
                  <th className="py-3">Waktu</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-[#0759c9]/10 last:border-0">
                    <td className="py-3 pr-4 font-bold text-[#051942]">{item.channel}</td>
                    <td className="py-3 pr-4 text-[#0f213b]">{item.phone}</td>
                    <td className="py-3 text-[#526682]">
                      {new Date(item.createdAt).toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
