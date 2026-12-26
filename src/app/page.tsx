import { HeaderNav } from "@/components/HeaderNav";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ContactPanel } from "@/components/ContactPanel";

const WA_URL =
  "https://wa.me/6285765363475?text=Halo%20HALLO%20LAUNDRY%2C%20saya%20ingin%20bertanya.";

const SOCIALS = [
  { name: "Instagram", handle: "@hallolaundry.batam", href: "https://instagram.com/hallolaundry.batam" },
  { name: "Threads", handle: "@hallolaundry.batam", href: "https://threads.net/@hallolaundry.batam" },
  { name: "Facebook", handle: "Hallo Laundry", href: "https://facebook.com" },
  { name: "TikTok", handle: "@hallolaundry.batam", href: "https://tiktok.com/@hallolaundry.batam" },
  { name: "YouTube", handle: "@hallolaundrybatam", href: "https://youtube.com/@hallolaundrybatam" },
] as const;

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <div className="relative z-10">
      <HeaderNav />

      <main>
        <section id="beranda" className="py-20 md:py-24">
          <div className="mx-auto grid w-[min(1140px,calc(100%-40px))] items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="liquid-chip inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold tracking-[2.4px] text-[#051942] uppercase">
                <span className="h-[7px] w-[7px] rounded-full bg-[#d5b26b] shadow-[0_0_10px_#d5b26b]" />
                HALLO LAUNDRY · BATAM
              </div>

              <h1 className="mt-5 mb-4 text-[clamp(38px,5vw,64px)] leading-[1.08] font-extrabold tracking-[-2px] text-[#051942]">
                Urusan laundry,
                <br />
                jadi{" "}
                <span className="font-serif italic text-[#0759c9]">lebih mudah.</span>
              </h1>

              <p className="max-w-[500px] text-[15px] text-[#526682]">
                Selamat datang di HALLO LAUNDRY. Kami hadir untuk membantu kebutuhan laundry Anda dengan praktis dan nyaman.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn rounded-full px-6 py-3.5 text-[13px] font-bold text-white"
                >
                  Hubungi via WhatsApp
                </a>
                <a
                  href="#tentang"
                  className="liquid-chip rounded-full px-6 py-3.5 text-[13px] font-bold text-[#051942]"
                >
                  Kenali Kami ↓
                </a>
              </div>

              <div className="liquid-chip mt-6 inline-flex rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#0f213b]">
                ⌖ Botania 1, Batam, Kepulauan Riau
              </div>
            </div>

            <HeroShowcase />
          </div>
        </section>

        <section id="tentang" className="py-20">
          <div className="mx-auto w-[min(1140px,calc(100%-40px))]">
            <div className="liquid-glass-card mx-auto flex max-w-[900px] flex-col items-center gap-7 rounded-[34px] p-9 md:flex-row">
              <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-[26px] border border-white/55 bg-gradient-to-br from-[#051942]/90 to-[#0759c9]/90 font-serif text-[26px] text-white shadow-lg">
                HL
              </div>
              <div>
                <div className="text-[11px] font-extrabold tracking-[2.4px] text-[#0759c9] uppercase">
                  TENTANG KAMI
                </div>
                <h2 className="mt-2 mb-3 text-[clamp(28px,4vw,42px)] font-extrabold text-[#051942]">
                  Kenalan dengan{" "}
                  <span className="font-serif italic text-[#0759c9]">HALLO LAUNDRY</span>
                </h2>
                <p className="text-[14.5px] text-[#526682]">
                  HALLO LAUNDRY adalah usaha laundry yang berlokasi di Botania 1, Batam. Kami ingin menjadi pilihan yang mudah dijangkau saat Anda membutuhkan bantuan untuk urusan laundry.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="kontak" className="bg-[#f2f7ff]/75 py-20">
          <div className="mx-auto grid w-[min(1140px,calc(100%-40px))] items-center gap-12 md:grid-cols-2">
            <div>
              <div className="text-[11px] font-extrabold tracking-[2.4px] text-[#0759c9] uppercase">
                HUBUNGI KAMI
              </div>
              <h2 className="mt-3 mb-3 text-[clamp(32px,4vw,46px)] leading-tight font-extrabold text-[#051942]">
                Ada yang ingin
                <br />
                <span className="font-serif italic text-[#0759c9]">ditanyakan?</span>
              </h2>
              <p className="text-[14.5px] text-[#526682]">
                Silakan hubungi kami melalui WhatsApp. Kami siap membantu menjawab pertanyaan Anda.
              </p>
            </div>

            <ContactPanel />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/25 bg-gradient-to-b from-[#051942]/92 to-[#030e26]/98 pt-14 text-[#dceaff] backdrop-blur-xl">
        <div className="mx-auto grid w-[min(1140px,calc(100%-40px))] gap-12 pb-11 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <a href="#beranda" className="mb-3 inline-flex items-center gap-3 text-lg font-extrabold text-white">
              <img
                src="/logo-hallo-laundry.jpg"
                alt="Logo HALLO LAUNDRY"
                className="h-[52px] w-[52px] rounded-full border-[1.5px] border-[#d5b26b] bg-white object-cover"
              />
              <span>HALLO LAUNDRY</span>
            </a>
            <p className="text-[13px] text-[#b5ccf0]">
              Terima kasih telah mengunjungi HALLO LAUNDRY. Ikuti akun media sosial kami untuk mendapatkan informasi terbaru.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Temukan Kami di Media Sosial</h3>
            <p className="mt-1 text-[13px] text-[#b5ccf0]">Tetap terhubung dengan HALLO LAUNDRY Batam.</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {SOCIALS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-[20px] border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/15"
                >
                  <div>
                    <b className="block text-sm text-white">{soc.name}</b>
                    <small className="block text-[10.5px] text-[#b5ccf0]">{soc.handle}</small>
                  </div>
                  <i className="not-italic text-[#f2dfb3]">↗</i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-[min(1140px,calc(100%-40px))] flex-col items-center justify-between gap-2 border-t border-white/15 py-5 text-xs text-[#9db8de] sm:flex-row">
          <span>© {year} HALLO LAUNDRY BATAM</span>
          <span>
            Dibuat dengan <b className="text-[#ff7e96]">♥</b> untuk Batam
          </span>
        </div>
      </footer>

      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
        className="liquid-btn fixed right-5 bottom-5 z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full text-sm font-extrabold text-white"
      >
        WA
      </a>
    </div>
  );
}
