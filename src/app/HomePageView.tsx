import Image from "next/image";

import { ContactForm } from "@/components/ContactForm";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navigation } from "@/components/Navigation";
import { NewsletterSection } from "@/components/NewsletterSection";
import type { NotesNavProps } from "@/components/Notes/NotesShell";
import { ReadingCard, readingCardProps } from "@/components/ReadingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import type { FooterContent, ReadingsSectionContent } from "@/data/defaults";
import type { Overrides } from "@/lib/content/nonBlank";
import { HOME_SECTION_IDS, readingAnchorId } from "@/lib/http/routes";
import { homeSectionPaddingClasses } from "@/lib/layoutStyles";
import type { NotesLink } from "@/lib/notes/notes";
import { sanityImageUrl } from "@/lib/sanity/imageUrl";
import type {
  MappedAbout,
  MappedFaqItem,
  MappedReading,
  MappedSocialLink,
  MappedTestimonial,
} from "@/lib/sanity/mappers";
import type { SanityLandingPage } from "@/lib/sanity/types";

export type HomePageViewProps = {
  nav: NotesNavProps;
  footerContent?: Overrides<FooterContent>;
  socialLinks: MappedSocialLink[];
  notesLink?: NotesLink;
  about: MappedAbout;
  readings: MappedReading[];
  testimonials: MappedTestimonial[];
  faqItems: MappedFaqItem[];
  faqNonce?: string;
  hero?: SanityLandingPage["hero"];
  howItWorks?: SanityLandingPage["howItWorks"];
  readingsSection: ReadingsSectionContent;
  testimonialsSection?: SanityLandingPage["testimonialsSection"];
  contactSection?: SanityLandingPage["contactSection"];
};

export function HomePageView({
  nav,
  footerContent,
  socialLinks,
  notesLink,
  about,
  readings,
  testimonials,
  faqItems,
  faqNonce,
  hero,
  howItWorks,
  readingsSection,
  testimonialsSection,
  contactSection,
}: HomePageViewProps) {
  return (
    <>
      <Navigation {...nav} />
      <main id="main">
        <Hero content={hero ?? undefined} />

        <section id={HOME_SECTION_IDS.about} className={`relative overflow-hidden ${homeSectionPaddingClasses}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-[350px] w-[350px] rounded-full border border-j-accent/[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[50px] -right-[50px] h-[280px] w-[280px] rounded-full border border-j-accent/[0.08]"
          />

          <SectionHeading heading={about.heading} />
          <div className="mt-14 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-16 items-start">
            <Image
              src={sanityImageUrl(about.imageUrl, { w: 600 })}
              alt="Josephine"
              width={300}
              height={375}
              loading="eager"
              fetchPriority="low"
              className="w-[clamp(200px,55vw,300px)] mx-auto md:mx-0 md:w-[300px] h-auto object-contain"
            />
            <div className="flex flex-col gap-5">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`font-body text-base leading-[1.9] font-light ${
                    index === 0 ? "text-j-text" : "text-j-text-muted"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-4">
                <p className="font-display text-lg italic text-j-text-muted">With love,</p>
                <p className="font-display text-2xl italic text-j-deep tracking-wide">
                  {about.signoff}
                </p>
              </div>
            </div>
          </div>
        </section>

        <HowItWorks content={howItWorks ?? undefined} className="bg-j-warm" />

        <section id={HOME_SECTION_IDS.readings} className={homeSectionPaddingClasses}>
          <SectionHeading
            heading={readingsSection.heading}
            subheading={readingsSection.subheading}
          />
          <ul className="mt-14 max-w-[900px] mx-auto flex flex-col gap-10">
            {readings.map((reading) => (
              <li key={reading.id} id={readingAnchorId(reading.id)}>
                <ReadingCard {...readingCardProps(reading, readingsSection)} />
              </li>
            ))}
          </ul>
        </section>

        <TestimonialsSection testimonials={testimonials} content={testimonialsSection ?? undefined} className="bg-j-warm" />

        <NewsletterSection />

        <FaqSection items={faqItems} nonce={faqNonce} />

        <ContactForm content={contactSection ?? undefined} className="bg-j-warm" />
      </main>

      <Footer content={footerContent} socialLinks={socialLinks} notesLink={notesLink} showNewsletterBox={false} />
    </>
  );
}
