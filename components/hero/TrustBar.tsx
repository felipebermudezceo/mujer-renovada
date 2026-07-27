const avatars = [
  { bg: "from-pink/30 to-pink/50", initials: "MR" },
  { bg: "from-gold/30 to-gold/50", initials: "AC" },
  { bg: "from-[#d4a574]/30 to-[#d4a574]/50", initials: "LP" },
  { bg: "from-[#c96b7c]/30 to-[#a85566]/50", initials: "SV" },
];

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-3.5 w-3.5 text-gold"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TrustBar() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 rounded-full border border-border/60 bg-white px-6 py-5 shadow-trust sm:flex-row sm:justify-between sm:gap-8 sm:px-10 sm:py-4">
      <div className="flex items-center gap-4">
        <div className="flex -space-x-3">
          {avatars.map((avatar, index) => (
            <div
              key={avatar.initials}
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${avatar.bg} text-[10px] font-semibold text-foreground/70`}
              style={{ zIndex: avatars.length - index }}
            >
              {avatar.initials}
            </div>
          ))}
        </div>
        <p className="max-w-[220px] text-[10px] font-semibold uppercase leading-snug tracking-wide text-muted sm:text-[11px]">
          <span className="text-foreground">+200 Mujeres</span>
          <br />
          ya transformaron su cuerpo
        </p>
      </div>

      <div className="hidden h-10 w-px bg-border sm:block" aria-hidden="true" />

      <div className="flex flex-col items-center gap-1 sm:items-end">
        <StarRating />
        <p className="text-sm text-muted">
          <span className="font-bold text-foreground">98%</span> satisfacción
        </p>
      </div>
    </div>
  );
}
