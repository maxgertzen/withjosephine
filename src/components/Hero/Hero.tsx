import { preload } from "react-dom";

import { Button } from "@/components/Button";
import { CelestialOrb } from "@/components/CelestialOrb";
import { StarField } from "@/components/StarField";
import { HERO_DEFAULTS, type HeroContent } from "@/data/defaults";
import { HERO_ORBS } from "@/lib/celestialPresets";
import { type Overrides, withNonBlankOverrides } from "@/lib/content/nonBlank";
import { HOME_SECTION_IDS } from "@/lib/http/routes";
import { deepLinkClasses } from "@/lib/textStyles";
import { mergeClasses } from "@/lib/utils";

const HERO_LOGO_SIZES = "(min-width: 900px) 384px, min(56vw, 240px)";
const HERO_LOGO_AVIF_SRCSET = "/images/logo-main-560.avif 560w, /images/logo-main.avif 960w";
const HERO_LOGO_WEBP_SRCSET = "/images/logo-main-560.webp 560w, /images/logo-main.webp 960w";

interface HeroProps {
  content?: Overrides<HeroContent>;
  className?: string;
}

function MoonCrescent({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path d="M28 4a18 18 0 1 0 0 32A22 22 0 0 1 28 4Z" fill="currentColor" />
    </svg>
  );
}

export function Hero({ content, className }: HeroProps) {
  const { tagline, introGreeting, introBody, ctaText, howItWorksLinkText } = withNonBlankOverrides(HERO_DEFAULTS, content);

  preload("/images/logo-main.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: HERO_LOGO_AVIF_SRCSET,
    imageSizes: HERO_LOGO_SIZES,
    fetchPriority: "high",
  });

  return (
    <section
      data-hero
      className={mergeClasses(
        "relative flex min-h-svh items-center justify-center overflow-hidden px-6 pt-28 pb-16",
        className,
      )}
      style={{
        background:
          "linear-gradient(160deg, var(--j-bg-section) 0%, var(--j-bg-primary) 55%, var(--j-bg-section) 100%)",
      }}
    >
      <StarField count={30} className="z-[1] opacity-[0.15]" />

      {HERO_ORBS.map((orb, index) => (
        <CelestialOrb key={index} {...orb} />
      ))}

      <MoonCrescent className="absolute bottom-[8%] right-[6%] z-[1] w-40 text-j-ornament/[0.12]" />
      <MoonCrescent className="absolute top-[14%] left-[4%] z-[1] w-[90px] text-j-ornament/10" />

      <div className="relative z-10 grid w-full max-w-[68rem] items-center gap-10 min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] min-[900px]:gap-16">
        <div className="j-hero-in-logo justify-self-center min-[900px]:order-last min-[900px]:justify-self-end">
          <picture>
            <source type="image/avif" srcSet={HERO_LOGO_AVIF_SRCSET} sizes={HERO_LOGO_SIZES} />
            <img
              src="/images/logo-main.webp"
              srcSet={HERO_LOGO_WEBP_SRCSET}
              sizes={HERO_LOGO_SIZES}
              alt="Josephine Soul Readings"
              width={960}
              height={960}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-[min(56vw,15rem)] min-[900px]:w-[min(100%,24rem)]"
            />
          </picture>
        </div>

        <div className="min-w-0 text-left">
          <p className="j-hero-in j-hero-delay-1 mb-4 font-body text-sm text-j-text-muted-warm">{tagline}</p>
          <h1 className="mb-6 break-words font-display text-[clamp(2.75rem,6vw,4.5rem)] font-light italic leading-[1.05] text-j-text-heading">
            {introGreeting}
          </h1>
          <p className="mb-8 max-w-[34rem] font-body text-lg leading-relaxed text-j-text">
            {introBody}
          </p>
          <div className="j-hero-in j-hero-delay-3 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button size="lg" href={`#${HOME_SECTION_IDS.readings}`}>
              {ctaText}
            </Button>
            <a href={`#${HOME_SECTION_IDS.howItWorks}`} className={deepLinkClasses}>
              {howItWorksLinkText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
