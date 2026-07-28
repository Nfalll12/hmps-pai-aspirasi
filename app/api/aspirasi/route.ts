import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const KATEGORI_VALID = [
  "Akademik",
  "Fasilitas & Sarana",
  "Organisasi & Kegiatan",
  "Lainnya",
];

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: NextRequest) {
  let body: {
    anonim?: boolean;
    nama?: string;
    nim?: string;
    kategori?: string;
    pesan?: string;
    website?: string; // honeypot
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Data tidak valid." },
      { status: 400 }
    );
  }

  const { anonim, nama = "", nim = "", pesan = "", website = "" } = body;
  const kategori = KATEGORI_VALID.includes(body.kategori ?? "")
    ? (body.kategori as string)
    : "Lainnya";

  // Honeypot terisi → kemungkinan besar bot. Balas seolah berhasil, jangan kirim ke Telegram.
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const pesanTrimmed = pesan.trim();
  if (pesanTrimmed.length < 10 || pesanTrimmed.length > 1000) {
    return NextResponse.json(
      {
        ok: false,
        message: "Tuliskan aspirasimu minimal 10 karakter (maks. 1000).",
      },
      { status: 400 }
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error(
      "TELEGRAM_BOT_TOKEN atau TELEGRAM_CHAT_ID belum diatur di environment variables."
    );
    return NextResponse.json(
      {
        ok: false,
        message:
          "Aspirasi belum bisa dikirim saat ini. Silakan coba lagi nanti.",
      },
      { status: 500 }
    );
  }

  const pengirim = anonim
    ? "Anonim"
    : [nama.trim(), nim.trim() ? `(${nim.trim()})` : ""]
        .filter(Boolean)
        .join(" ") || "Anonim";

  const waktu = new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "long",
    timeStyle: "short",
  });

  const text = [
    "📬 <b>Aspirasi Baru — HMPS PAI</b>",
    "",
    `<b>Kategori:</b> ${escapeHtml(kategori)}`,
    `<b>Pengirim:</b> ${escapeHtml(pengirim)}`,
    `<b>Waktu:</b> ${escapeHtml(waktu)} WIB`,
    "",
    "<b>Pesan:</b>",
    escapeHtml(pesanTrimmed),
  ].join("\n");

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
      }
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error("Gagal mengirim ke Telegram:", errBody);
      return NextResponse.json(
        {
          ok: false,
          message: "Aspirasi belum terkirim. Coba lagi sebentar lagi.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error saat menghubungi Telegram API:", err);
    return NextResponse.json(
      {
        ok: false,
        message: "Aspirasi belum terkirim. Coba lagi sebentar lagi.",
      },
      { status: 500 }
    );
  }
}
