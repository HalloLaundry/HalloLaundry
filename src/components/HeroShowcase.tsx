"use client";

import { PointerEvent, useEffect, useState } from "react";

export function HeroShowcase() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const onScroll = () => setParallaxY(Math.min(40, window.scrollY * 0.08));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 14,
      sx: x * 100,
      sy: y * 100,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
      className="relative flex min-h-[390px] items-center justify-center [perspective:1100px]"
    >
      <div
        aria-hidden="true"
        className="liquid-ring h-[420px] w-[420px] border-[1.5px] border-white/75 shadow-[inset_0_0_28px_rgba(40,165,255,0.16)] [animation:liquidRingSpin_26s_linear_infinite]"
      />
      <div
        aria-hidden="true"
        className="liquid-ring h-[370px] w-[370px] border border-[#d5b26b]/55 [animation:liquidRingSpinRev_20s_linear_infinite]"
      />

      <div
        className="relative z-10 w-[min(340px,82%)] transition-transform duration-200 ease-out"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        <div
          className="liquid-glass-card relative aspect-square rounded-[44px] p-4 transition-[transform,border-radius] duration-500 hover:rounded-[34px_52px_38px_50px]"
          style={{
            transform: tilt.active
              ? `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg) scale(1.02)`
              : undefined,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${tilt.sx.toFixed(1)}% ${tilt.sy.toFixed(1)}%, rgba(255,255,255,0.72), rgba(106,208,255,0.16) 45%, transparent 72%)`,
            }}
          />
          <img
            src="/logo-hallo-laundry.jpg"
            alt="HALLO LAUNDRY Batam"
            className="relative z-10 h-full w-full rounded-[30px] object-contain"
          />
        </div>
      </div>

      <div className="liquid-glass-card absolute bottom-5 left-0 z-20 flex items-center gap-3 rounded-[22px] px-4 py-3 [animation:glassFloat_5.2s_ease-in-out_infinite]">
        <span className="text-lg text-[#d5b26b]">✦</span>
        <div className="leading-tight">
          <b className="block text-xs font-extrabold text-[#051942]">HALLO LAUNDRY</b>
          <small className="block text-[10px] text-[#526682]">Salam hangat dari Batam</small>
        </div>
      </div>
    </div>
  );
}
