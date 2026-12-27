import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, ...props }: Record<string, unknown>) => <img alt={alt as string} {...props} />,
}));

import { HERO_DEFAULTS } from "@/data/defaults";

import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders h1 for SEO", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders custom content when provided", () => {
    const content = {
      tagline: "Custom Tagline",
      introGreeting: "Hello there.",
      introBody: "First paragraph.\n\nSecond paragraph.",
      ctaText: "Get Started",
      howItWorksLinkText: "See the steps",
    };

    render(<Hero content={content} />);

    expect(screen.getByText("Custom Tagline")).toBeInTheDocument();
    expect(screen.getByText("Hello there.")).toBeInTheDocument();
    expect(screen.getByText("Get Started")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See the steps" })).toHaveAttribute("href", "#how-it-works");
  });

  it("shows the greeting as the page heading", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1, name: HERO_DEFAULTS.introGreeting })).toBeVisible();
  });

  it("renders the intro exactly as typed, keeping every line break and blank line", () => {
    const introBody = "First paragraph.\nSame paragraph, new line.\n\nSecond paragraph.\n\n\nThird paragraph.";

    render(<Hero content={{ ...HERO_DEFAULTS, introBody }} />);

    expect(screen.getByText((_, element) => element?.textContent === introBody)).toBeInTheDocument();
  });

  it("links the main button to the readings and the small link to How it works", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: HERO_DEFAULTS.ctaText })).toHaveAttribute("href", "#readings");
    expect(screen.getByRole("link", { name: HERO_DEFAULTS.howItWorksLinkText })).toHaveAttribute("href", "#how-it-works");
  });
});
