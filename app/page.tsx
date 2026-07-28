import AspirationForm from "@/components/AspirationForm";
import { IslamicStar, SectionDivider } from "@/components/Ornaments";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-14 sm:px-8 md:py-20">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IslamicStar className="h-6 w-6 text-gold" />
            <span className="font-mono text-xs uppercase tracking-widest2 text-muted">
              HMPS PAI
            </span>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest2 text-muted">
            Wadah Aspirasi
          </span>
        </header>

        {/* Hero */}
        <section className="mt-20 animate-fadeUp md:mt-28">
          <p className="font-mono text-xs uppercase tracking-widest2 text-gold">
            Himpunan Mahasiswa Program Studi · Pendidikan Agama Islam
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.15] text-parchment sm:text-5xl md:text-6xl">
            Suarakan aspirasimu,{" "}
            <em className="italic text-goldSoft">kami tindak lanjuti.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Ruang terbuka bagi mahasiswa Pendidikan Agama Islam untuk
            menyampaikan kritik, saran, dan gagasan. Setiap pesan yang masuk
            dibaca langsung oleh pengurus HMPS PAI — boleh dengan nama, boleh
            juga anonim.
          </p>
        </section>

        <div className="my-16 animate-fadeIn md:my-20">
          <SectionDivider />
        </div>

        {/* Form */}
        <section className="animate-fadeUp">
          <AspirationForm />
        </section>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center gap-2 border-t border-sage/10 pt-8 text-center md:mt-24">
          <IslamicStar className="h-4 w-4 text-gold/60" />
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-muted/70">
            HMPS PAI · Program Studi Pendidikan Agama Islam
          </p>
          <p className="text-xs text-muted/50">
            © {new Date().getFullYear()} — dibangun untuk mahasiswa PAI
          </p>
        </footer>
      </div>
    </main>
  );
}
