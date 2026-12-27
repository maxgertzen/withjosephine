import type { Meta, StoryObj } from "@storybook/react";

import { TestimonialsSection } from "./TestimonialsSection";

const meta: Meta<typeof TestimonialsSection> = {
  title: "Components/Content/TestimonialsSection",
  component: TestimonialsSection,
  parameters: { layout: "fullscreen" },
  args: {
    className: "bg-j-warm",
    testimonials: [
      { id: 1, quote: "Every word landed. I keep going back to the voice note.", name: "Sarah", detail: "Soul Blueprint" },
      { id: 2, quote: "It explained patterns I had been circling for years.", name: "Maya", detail: "Birth Chart Reading" },
      { id: 3, quote: "Gentle, clear and specific.", name: "Lior", detail: "Akashic Record Reading" },
      { id: 4, quote: "I felt seen.", name: "Dana", detail: "Soul Blueprint" },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof TestimonialsSection>;

export const Default: Story = {};

export const TwoOnly: Story = {
  args: { testimonials: [{ id: 1, quote: "Every word landed.", name: "Sarah", detail: "Soul Blueprint" }, { id: 2, quote: "It explained patterns.", name: "Maya", detail: "Birth Chart Reading" }] },
};
