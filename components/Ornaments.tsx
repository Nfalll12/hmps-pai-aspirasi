export function IslamicStar({
  className = "",
  strokeOpacity = 1,
}: {
  className?: string;
  strokeOpacity?: number;
}) {
  // Bintang delapan (rub el hizb) dari dua bujur sangkar tumpang tindih —
  // konstruksi geometris klasik, digambar ulang sebagai garis tipis (bukan reproduksi karya seni).
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <rect
        x="20"
        y="20"
        width="60"
        height="60"
        stroke="currentColor"
        strokeOpacity={strokeOpacity}
        strokeWidth="1"
      />
      <rect
        x="20"
        y="20"
        width="60"
        height="60"
        stroke="currentColor"
        strokeOpacity={strokeOpacity}
        strokeWidth="1"
        transform="rotate(45 50 50)"
      />
    </svg>
  );
}

export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gold/40" />
      <svg viewBox="0 0 20 20" className="h-2.5 w-2.5 text-gold/70" fill="none">
        <rect
          x="4"
          y="4"
          width="12"
          height="12"
          stroke="currentColor"
          strokeWidth="1"
          transform="rotate(45 10 10)"
        />
      </svg>
      <span className="h-px w-16 bg-gold/40" />
    </div>
  );
}
