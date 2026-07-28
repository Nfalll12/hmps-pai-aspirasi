"use client";

import { useState, FormEvent } from "react";
import { IslamicStar } from "./Ornaments";

const KATEGORI_OPTIONS = [
  "Akademik",
  "Fasilitas & Sarana",
  "Organisasi & Kegiatan",
  "Lainnya",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function AspirationForm() {
  const [anonim, setAnonim] = useState(false);
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [kategori, setKategori] = useState(KATEGORI_OPTIONS[0]);
  const [pesan, setPesan] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, harus tetap kosong
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const pesanValid = pesan.trim().length >= 10 && pesan.trim().length <= 1000;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!pesanValid) {
      setStatus("error");
      setErrorMsg("Tuliskan aspirasimu minimal 10 karakter (maks. 1000).");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/aspirasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonim,
          nama: anonim ? "" : nama.trim(),
          nim: anonim ? "" : nim.trim(),
          kategori,
          pesan: pesan.trim(),
          website, // honeypot
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data?.message || "Gagal mengirim aspirasi.");
      }

      setStatus("success");
      setNama("");
      setNim("");
      setPesan("");
      setKategori(KATEGORI_OPTIONS[0]);
      setAnonim(false);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Aspirasi belum terkirim. Coba lagi sebentar lagi."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-panel px-8 py-14 text-center md:px-10">
        <IslamicStar className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 text-gold" strokeOpacity={0.06} />
        <p className="relative font-mono text-xs uppercase tracking-widest2 text-gold">
          Terkirim
        </p>
        <h3 className="relative mt-4 font-display text-2xl italic text-parchment md:text-3xl">
          Aspirasimu sudah kami terima.
        </h3>
        <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Terima kasih sudah bersuara. Pengurus HMPS PAI akan membacanya dan
          menindaklanjuti bila diperlukan.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="relative mt-8 font-mono text-xs uppercase tracking-widest2 text-sage underline decoration-sage/40 underline-offset-4 hover:text-goldSoft"
        >
          Kirim aspirasi lain
        </button>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-sm border border-gold/20 bg-panel px-6 py-10 sm:px-10 sm:py-12">
      <IslamicStar className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 text-gold" strokeOpacity={0.05} />

      <div className="relative mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-gold">
            Formulir
          </p>
          <h2 className="mt-2 font-display text-2xl text-parchment md:text-3xl">
            Tulis Aspirasimu
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-8" noValidate>
        {/* Honeypot — disembunyikan dari pengguna, jebakan untuk bot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Jangan diisi</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Toggle anonim */}
        <div className="flex items-center justify-between gap-4 border-b border-sage/15 pb-6">
          <div>
            <p className="text-sm font-medium text-parchment">
              Kirim secara anonim
            </p>
            <p className="mt-1 text-xs text-muted">
              Nama dan NIM tidak akan disertakan bila diaktifkan.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={anonim}
            onClick={() => setAnonim((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
              anonim ? "bg-gold" : "bg-sage/25"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-ink transition-transform duration-200 ${
                anonim ? "translate-x-[22px]" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nama"
              className="font-mono text-xs uppercase tracking-widest2 text-muted"
            >
              Nama {anonim ? "(nonaktif)" : "(opsional)"}
            </label>
            <input
              id="nama"
              type="text"
              disabled={anonim}
              value={anonim ? "" : nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama lengkap"
              className="field-line mt-3 w-full bg-transparent py-2 text-parchment placeholder:text-muted/50"
              maxLength={80}
            />
          </div>
          <div>
            <label
              htmlFor="nim"
              className="font-mono text-xs uppercase tracking-widest2 text-muted"
            >
              NIM / Kelas {anonim ? "(nonaktif)" : "(opsional)"}
            </label>
            <input
              id="nim"
              type="text"
              disabled={anonim}
              value={anonim ? "" : nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="cth. 2024 / PAI 2B"
              className="field-line mt-3 w-full bg-transparent py-2 text-parchment placeholder:text-muted/50"
              maxLength={40}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="kategori"
            className="font-mono text-xs uppercase tracking-widest2 text-muted"
          >
            Kategori
          </label>
          <select
            id="kategori"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="field-line mt-3 w-full cursor-pointer bg-transparent py-2 text-parchment [&>option]:bg-panel"
          >
            {KATEGORI_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="pesan"
              className="font-mono text-xs uppercase tracking-widest2 text-muted"
            >
              Aspirasi
            </label>
            <span className="font-mono text-[11px] text-muted/70">
              {pesan.trim().length}/1000
            </span>
          </div>
          <textarea
            id="pesan"
            required
            rows={5}
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            placeholder="Tuliskan aspirasi, kritik, atau saranmu di sini..."
            className="field-line mt-3 w-full resize-none bg-transparent py-2 text-parchment placeholder:text-muted/50"
            maxLength={1000}
          />
        </div>

        {status === "error" && (
          <p className="border-l-2 border-red-400/60 pl-3 text-sm text-red-300/90">
            {errorMsg}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 pt-2">
          <p className="text-xs leading-relaxed text-muted">
            Pesan diteruskan langsung ke pengurus HMPS PAI.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-gold shrink-0 rounded-sm bg-gold px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-ink"
          >
            {status === "submitting" ? "Mengirim..." : "Kirim Aspirasi"}
          </button>
        </div>
      </form>
    </div>
  );
}
