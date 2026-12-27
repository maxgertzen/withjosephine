import type { ReactNode } from "react";

import { mutedLabelClasses } from "@/lib/textStyles";

export const cardSurfaceClasses =
  "bg-j-ivory border border-j-border-subtle rounded-[20px] p-6 shadow-j-soft";

export const cardLabelClasses = mutedLabelClasses;

export function GiftCardSurface({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={`w-full ${cardSurfaceClasses} flex flex-col gap-3 text-center`}>
      <h2 className={cardLabelClasses}>{label}</h2>
      {children}
    </section>
  );
}
