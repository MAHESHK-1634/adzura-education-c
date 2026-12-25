export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div className={`flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}>
          <span
            className={`h-[2px] w-6 rounded-full ${light ? 'bg-gold' : 'bg-teal'}`}
            aria-hidden="true"
          />
          <span
            className={`text-xs font-bold uppercase tracking-[0.14em] ${
              light ? 'text-gold' : 'text-teal'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`mt-3 text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.16] tracking-tight ${
          light ? 'text-surface' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-sm sm:text-base lg:text-[17px] leading-relaxed ${
            light ? 'text-ivory/80' : 'text-slate'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
