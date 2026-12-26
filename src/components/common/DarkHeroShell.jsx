import { getResponsiveMediaProps } from '../../config/media';

/**
 * Shared full-width dark navy photo hero shell used on Home, About, FAQs, and Contact.
 * - Split 7/12 + 5/12 layout when rightCard is provided (Home).
 * - Balanced centered editorial banner when rightCard is omitted (About, FAQs, Contact).
 */
export function DarkHeroShell({
  imageAsset,
  topBanner = null,
  leftContent,
  rightCard = null,
  desktopMinHeight,
}) {
  const heroImageProps = getResponsiveMediaProps(
    imageAsset,
    [640, 960, 1280, 1600],
    '100vw'
  );

  const heightClass =
    desktopMinHeight || (rightCard ? 'lg:min-h-[680px]' : 'lg:min-h-[380px]');

  return (
    <section
      className={`relative overflow-hidden bg-[#0F1F3D] ${
        topBanner
          ? 'pt-[84px] pb-10 sm:pt-[104px] sm:pb-12 lg:pt-[108px] lg:pb-14'
          : 'pt-[88px] pb-10 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-14'
      } ${heightClass} flex items-center`}
    >
      <img
        {...heroImageProps}
        alt={imageAsset?.alt || 'Adzura Educational Service'}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {rightCard ? (
        <>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(15, 31, 61, 0.92) 0%, rgba(15, 31, 61, 0.85) 55%, rgba(15, 31, 61, 0.94) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(15, 31, 61, 0.95) 0%, rgba(15, 31, 61, 0.84) 48%, rgba(15, 31, 61, 0.42) 100%)',
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 31, 61, 0.88) 0%, rgba(15, 31, 61, 0.78) 50%, rgba(15, 31, 61, 0.90) 100%)',
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {topBanner && (
          <div className="mb-7 sm:mb-9 text-center animate-fade-up">
            {topBanner}
          </div>
        )}
        {rightCard ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-white animate-fade-up">
              {leftContent}
            </div>
            <div className="lg:col-span-5 animate-fade-up [animation-delay:90ms]">{rightCard}</div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl text-center text-white animate-fade-up">
            {leftContent}
          </div>
        )}
      </div>
    </section>
  );
}
