import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F2A24", // latar utama, hijau tua nyaris gelap
        panel: "#153029", // panel/kartu, sedikit lebih terang dari ink
        panel2: "#1B3B32", // panel sekunder / hover state
        gold: "#C9A24B", // aksen emas, terinspirasi iluminasi manuskrip
        goldSoft: "#DCC28A", // emas lebih terang untuk teks/hover
        sage: "#7FA98F", // hijau sage lembut, aksen sekunder
        parchment: "#F3EFE3", // teks utama di atas latar gelap
        muted: "#9FB3AB", // teks sekunder/redup
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(60% 60% at 50% 0%, rgba(201,162,75,0.10) 0%, rgba(201,162,75,0) 70%)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        fadeIn: "fadeIn 1.1s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
