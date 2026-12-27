import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TESTIMONIALS_SECTION_DEFAULTS } from "@/data/defaults";

import { TestimonialsSection } from "./TestimonialsSection";

const testimonials = [1, 2, 3, 4, 5].map((index) => ({
  id: index,
  quote: `Quote ${index}`,
  name: `Name ${index}`,
  detail: `Detail ${index}`,
}));

describe("TestimonialsSection", () => {
  it("shows two kind words and keeps the rest behind a link that counts them", async () => {
    render(<TestimonialsSection testimonials={testimonials} />);

    expect(screen.getByText("Quote 1")).toBeVisible();
    expect(screen.getByText("Quote 2")).toBeVisible();
    expect(screen.getByText("Quote 3")).not.toBeVisible();

    await userEvent.click(screen.getByText("Read 3 more from clients"));

    expect(screen.getByText("Quote 5")).toBeVisible();
  });

  it("keeps the link in place once open so the list can be closed again", async () => {
    render(<TestimonialsSection testimonials={testimonials} />);
    const link = screen.getByText("Read 3 more from clients").closest("summary");

    await userEvent.click(link!);

    expect(link).toContainElement(screen.getByText(TESTIMONIALS_SECTION_DEFAULTS.lessLabel));
    await userEvent.click(link!);
    expect(screen.getByText("Quote 5")).not.toBeVisible();
  });

  it("uses Becky's own link words and heading", () => {
    render(<TestimonialsSection testimonials={testimonials} content={{ heading: "kind words", moreLabel: "See all {count}" }} />);

    expect(screen.getByRole("heading", { name: "kind words" })).toBeInTheDocument();
    expect(screen.getByText("See all 3")).toBeInTheDocument();
  });

  it("shows no link when there are only two", () => {
    render(<TestimonialsSection testimonials={testimonials.slice(0, 2)} />);

    expect(screen.queryByText(/more from clients/)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: TESTIMONIALS_SECTION_DEFAULTS.heading })).toBeInTheDocument();
  });
});
