import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TESTIMONIALS_SECTION_DEFAULTS, type TestimonialsSectionContent } from "@/data/defaults";
import { type Overrides, withNonBlankOverrides } from "@/lib/content/nonBlank";
import { applyTokens } from "@/lib/emails/applyTokens";
import { homeSectionPaddingClasses } from "@/lib/layoutStyles";
import type { MappedTestimonial } from "@/lib/sanity/mappers";
import { deepLinkClasses, focusRingClasses } from "@/lib/textStyles";
import { mergeClasses } from "@/lib/utils";

const SHOWN_FIRST = 2;
const COLUMNS_CLASSES = "mx-auto max-w-5xl columns-1 gap-8 md:columns-2";

type TestimonialsSectionProps = {
  testimonials: MappedTestimonial[];
  content?: Overrides<TestimonialsSectionContent>;
  className?: string;
};

function TestimonialColumns({ testimonials, className }: { testimonials: MappedTestimonial[]; className?: string }) {
  return (
    <div className={mergeClasses(COLUMNS_CLASSES, className)}>
      {testimonials.map((testimonial) => (
        <TestimonialCard
          key={testimonial.id}
          quote={testimonial.quote}
          name={testimonial.name}
          detail={testimonial.detail}
          className="mb-8 break-inside-avoid"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection({ testimonials, content, className }: TestimonialsSectionProps) {
  const { heading, moreLabel, lessLabel } = withNonBlankOverrides(TESTIMONIALS_SECTION_DEFAULTS, content);
  const shown = testimonials.slice(0, SHOWN_FIRST);
  const more = testimonials.slice(SHOWN_FIRST);

  return (
    <section className={mergeClasses(homeSectionPaddingClasses, className)}>
      <SectionHeading heading={heading} />
      <TestimonialColumns testimonials={shown} className="mt-14" />
      {more.length > 0 && (
        <details className="group mx-auto max-w-5xl">
          <summary
            className={mergeClasses(
              deepLinkClasses,
              focusRingClasses,
              "mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center group-open:mb-8 [&::-webkit-details-marker]:hidden",
            )}
          >
            <span className="group-open:hidden">{applyTokens(moreLabel, { count: more.length })}</span>
            <span className="hidden group-open:inline">{lessLabel}</span>
          </summary>
          <TestimonialColumns testimonials={more} />
        </details>
      )}
    </section>
  );
}
