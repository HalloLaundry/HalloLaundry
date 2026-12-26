"use client";

import { useEffect, useRef, useState } from "react";

const WA_URL =
  "https://wa.me/6285765363475?text=Halo%20HALLO%20LAUNDRY%2C%20saya%20ingin%20bertanya.";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "kontak", label: "Kontak" },
] as const;

export function HeaderNav() {
  const [active, setActive] = useState<string>("beranda");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const syncIndicator = () => {
      const el = linkRefs.current[active];
      const container = navRef.current;
      if (!el || !container || window.innerWidth <= 768) return;
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      setIndicator({ left: eRect.left - cRect.left, width: eRect.width });
    };

    syncIndicator();
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [active]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (y / max) * 100 : 0);
      setScrolled(y > 12);

      let current = "beranda";
      for (const item of NAV_ITEMS) {
        const sec = document.getElementById(item.id);
        if (sec && y + 170 >= sec.offsetTop) current = item.id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logWhatsapp = () => {
    void fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: "whatsapp", phone: "085765363475" }),
    }).catch(() => {});
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 z-[1000] h-[3px] bg-gradient-to-r from-[#0759c9] via-[#6ad0ff] to-[#d5b26b]"
        style={{ width: `${progress}%` }}
      />

      <div className="relative z-[55] border-b border-[#f2dfb3]/25 bg-[#030e26]/90 px-3 py-2 text-center text-[10.5px] font-bold tracking-[2.2px] text-[#eef6ff] backdrop-blur-md">
        HALLO LAUNDRY BATAM <span className="mx-2 text-[#f2dfb3]">•</span> BERSIH{" "}
        <span className="mx-2 text-[#f2dfb3]">•</span> WANGI{" "}
        <span className="mx-2 text-[#f2dfb3]">•</span> RAPI
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-white/80 bg-white/75 backdrop-blur-2xl transition-shadow ${
          scrolled ? "shadow-[0_16px_40px_rgba(5,25,66,0.1)]" : ""
        }`}
      >
        <div className="mx-auto flex h-20 w-[min(1140px,calc(100%-40px))] items-center justify-between gap-5">
          <a href="#beranda" className="flex items-center gap-3 font-extrabold text-[#051942]">
            <span className="rounded-full bg-gradient-to-br from-white via-[#28a5ff] to-[#d5b26b] p-[2.5px] shadow-md">
              <img
                src="/logo-hallo-laundry.jpg"
                alt="Logo HALLO LAUNDRY Batam"
                className="h-[46px] w-[46px] rounded-full bg-white object-cover"
              />
            </span>
            <span className="leading-tight">
              <strong className="block">HALLO LAUNDRY</strong>
              <small className="block text-[9px] tracking-[3.2px] text-[#0759c9]">BATAM</small>
            </span>
          </a>

          <button
            type="button"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="liquid-chip flex h-11 w-11 flex-col items-center justify-center gap-1 rounded-2xl md:hidden"
          >
            <span className="h-0.5 w-4 bg-[#051942]" />
            <span className="h-0.5 w-4 bg-[#051942]" />
            <span className="h-0.5 w-4 bg-[#051942]" />
          </button>

          <nav
            ref={navRef}
            className={`${
              open ? "flex" : "hidden"
            } absolute top-20 right-4 left-4 flex-col gap-2 rounded-[26px] border border-white/85 bg-white/90 p-4 text-[13px] font-semibold text-[#526682] shadow-xl backdrop-blur-2xl md:relative md:top-auto md:right-auto md:left-auto md:flex md:flex-row md:items-center md:gap-1.5 md:rounded-full md:bg-white/50 md:p-1.5 md:shadow-none`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-1.5 hidden rounded-full border border-white bg-white/95 shadow-sm transition-all duration-500 md:block"
              style={{ left: indicator.left, width: indicator.width }}
            />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`relative z-10 rounded-full px-4 py-2 transition-colors ${
                  active === item.id ? "text-[#051942]" : "hover:text-[#051942]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={logWhatsapp}
              className="liquid-btn rounded-full px-5 py-2.5 text-center text-xs font-bold text-white"
            >
              Hubungi Kami ↗
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
