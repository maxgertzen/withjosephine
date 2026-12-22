import { describe, expect, it } from "vitest";

import { LABEL_FIXES, labelEdits } from "./tidy-label-copy.mts";

describe("labelEdits", () => {
  it("changes only the exact old words in the named field, keyed by array item", () => {
    const siteSettings = {
      copyrightText: "Josephine. All rights reserved.",
      navLinks: [
        { _key: "nav-how", label: "How It Works" },
        { _key: "nav-about", label: "About" },
      ],
      footerNote: "How It Works",
    };

    expect(labelEdits(siteSettings, LABEL_FIXES.siteSettings)).toEqual([
      { path: "copyrightText", from: "Josephine. All rights reserved.", to: "Josephine." },
      { path: 'navLinks[_key=="nav-how"].label', from: "How It Works", to: "How it works" },
    ]);
  });

  it("leaves words Becky already changed alone", () => {
    const bookingForm = { nextButtonText: "Continue", readingPageContent: { previousPageLabel: "Go back" } };

    expect(labelEdits(bookingForm, LABEL_FIXES.bookingForm)).toEqual([]);
  });
});
