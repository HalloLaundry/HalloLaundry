"use client";

import { useState } from "react";

const WA_NUMBER_DISPLAY = "0857-6536-3475";
const WA_NUMBER_RAW = "085765363475";
const WA_URL =
  "https://wa.me/6285765363475?text=Halo%20HALLO%20LAUNDRY%2C%20saya%20ingin%20bertanya.";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2400);
  };

  const recordInquiry = (channel: "copy" | "whatsapp") => {
    void fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel, phone: WA_NUMBER_RAW }),
    }).catch(() => {});
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WA_NUMBER_RAW);
      setCopied(true);
      showToast(`Nomor WhatsApp ${WA_NUMBER_DISPLAY} disalin`);
      recordInquiry("copy");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast(WA_NUMBER_DISPLAY);
    }
  };

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed top-24 left-1/2 z-[999] inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/35 bg-[#051942]/85 px-5 py-3 text-xs text-white shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <span className="text-[#f2dfb3]">✦</span>
        <span>{toast}</span>
      </div>

      <div className="liquid-glass-card rounded-[34px] p-8">
        <div className="mb-4 flex items-center gap-4 border-b border-[#0759c9]/10 pb-5">
          <div className="liquid-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#0759c9]">
            ⌖
          </div>
          <div>
            <small className="block text-[11px] text-[#526682]">Alamat</small>
            <b className="block text-[13.5px] font-bold text-[#051942]">
              Botania 1, Perumahan Bukit Raya Blok C7 No. 15, Batam
            </b>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-4 border-b border-[#0759c9]/10 pb-5">
          <div className="liquid-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#0759c9]">
            ☎
          </div>
          <div className="flex-1">
            <small className="block text-[11px] text-[#526682]">WhatsApp</small>
            <b className="block text-[13.5px] font-bold text-[#051942]">{WA_NUMBER_DISPLAY}</b>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className={`liquid-chip cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              copied ? "bg-[#129c60]/90 text-white" : "text-[#0759c9]"
            }`}
          >
            {copied ? "Tersalin ✓" : "Salin"}
          </button>
        </div>

        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => recordInquiry("whatsapp")}
          className="liquid-btn flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[13px] font-bold text-white"
        >
          Hubungi Kami Sekarang <span>↗</span>
        </a>
      </div>
    </>
  );
}
