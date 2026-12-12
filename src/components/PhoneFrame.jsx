export function PhoneFrame({
  src,
  alt,
  highPriority = false,
  className = '',
  badge,
}) {
  return (
    <div
      className={`relative mx-auto w-[270px] sm:w-[295px] rounded-[2.6rem] bg-[#16201E] p-[9px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/15 ${className}`}
    >
      {/* Subtle hardware side accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] top-28 h-14 w-[3px] rounded-r bg-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-24 h-10 w-[3px] rounded-l bg-white/15"
      />

      <div className="relative overflow-hidden rounded-[2.1rem] bg-[#0B1110] ring-1 ring-black/60">
        <img
          src={src}
          alt={alt}
          width="360"
          height="780"
          fetchPriority={highPriority ? 'high' : undefined}
          loading={highPriority ? undefined : 'lazy'}
          decoding={highPriority ? 'sync' : 'async'}
          className="block w-full h-auto object-cover"
        />
        {badge ? (
          <div className="absolute bottom-3 left-3 right-3 flex justify-center pointer-events-none">
            <span className="glass-pill rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-[#E8F4F0] shadow-lg">
              {badge}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
