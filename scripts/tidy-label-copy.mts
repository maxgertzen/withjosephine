import type { SanityClient } from "@sanity/client";

import {
  CONTACT_DEFAULTS,
  FOOTER_DEFAULTS,
  HERO_DEFAULTS,
  NOT_FOUND_PAGE_DEFAULTS,
  PAYMENT_BUTTON_TEXT_FALLBACK,
  READING_PAGE_DEFAULTS,
  READINGS_SECTION_DEFAULTS,
} from "../src/data/defaults";
import { loadDotenv } from "./_lib/loadDotenv.mts";
import { isMainModule } from "./_lib/main.mts";
import { rawPerspectiveClient } from "./_lib/sanity-write-client.mts";

type LabelFix = { field: string; from: string; to: string };

export const LABEL_FIXES: Record<string, LabelFix[]> = {
  siteSettings: [
    { field: "copyrightText", from: "Josephine. All rights reserved.", to: FOOTER_DEFAULTS.copyrightText },
    { field: "label", from: "How It Works", to: "How it works" },
    { field: "navCtaText", from: "Book a Reading", to: "Book a reading" },
  ],
  landingPage: [
    { field: "ctaText", from: "Explore Readings", to: HERO_DEFAULTS.ctaText },
    { field: "learnMoreLabel", from: "Learn More ↓", to: READINGS_SECTION_DEFAULTS.learnMoreLabel },
    { field: "showLessLabel", from: "Show Less ↑", to: READINGS_SECTION_DEFAULTS.showLessLabel },
    { field: "bookButtonText", from: "Book This Reading", to: READINGS_SECTION_DEFAULTS.bookButtonText },
    { field: "submitText", from: "Send Message", to: CONTACT_DEFAULTS.submitText },
  ],
  formSection: [{ field: "marginaliaLabel", from: "Your name", to: "Your details" }],
  bookingForm: [
    { field: "nextButtonText", from: "Next →", to: "Next" },
    { field: "backToReadingsLabel", from: "← Back to all readings", to: READING_PAGE_DEFAULTS.backToReadingsLabel },
    { field: "previousPageLabel", from: "← Previous page", to: READING_PAGE_DEFAULTS.previousPageLabel },
  ],
  bookingPage: [{ field: "paymentButtonText", from: "Continue to payment →", to: PAYMENT_BUTTON_TEXT_FALLBACK }],
  notFoundPage: [{ field: "buttonText", from: "Return Home", to: NOT_FOUND_PAGE_DEFAULTS.buttonText }],
};

type Edit = { path: string; from: string; to: string };

function pathStep(parent: string, key: string | number, item?: unknown): string {
  if (typeof key === "number") {
    const itemKey = (item as { _key?: unknown } | null)?._key;
    return typeof itemKey === "string" ? `${parent}[_key=="${itemKey}"]` : `${parent}[${key}]`;
  }
  return parent ? `${parent}.${key}` : key;
}

export function labelEdits(value: unknown, fixes: LabelFix[], path = ""): Edit[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => labelEdits(item, fixes, pathStep(path, index, item)));
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) => {
    const fix = typeof child === "string" ? fixes.find((candidate) => candidate.field === key && candidate.from === child) : undefined;
    if (fix) return [{ path: pathStep(path, key), from: fix.from, to: fix.to }];
    return labelEdits(child, fixes, pathStep(path, key));
  });
}

async function editsFor(client: SanityClient, type: string, fixes: LabelFix[]) {
  const docs = await client.fetch<Record<string, unknown>[]>(`*[_type == $type && !(_id in path("versions.**"))]`, { type });
  return docs
    .map((doc) => ({ _id: String(doc._id), _rev: String(doc._rev), edits: labelEdits(doc, fixes) }))
    .filter((doc) => doc.edits.length > 0);
}

async function run(opts: { dataset: string; apply: boolean }): Promise<void> {
  const client = rawPerspectiveClient(opts.dataset, opts.apply);
  const docs = (await Promise.all(Object.entries(LABEL_FIXES).map(([type, fixes]) => editsFor(client, type, fixes)))).flat();

  if (docs.length === 0) {
    console.log(`[${opts.dataset}] nothing to change.`);
    return;
  }

  const transaction = client.transaction();
  for (const doc of docs) {
    for (const edit of doc.edits) {
      console.log(`[${opts.dataset}] ${opts.apply ? "setting" : "would set"} ${doc._id} ${edit.path}: "${edit.from}" -> "${edit.to}"`);
    }
    transaction.patch(doc._id, (patch) =>
      patch.ifRevisionId(doc._rev).set(Object.fromEntries(doc.edits.map((edit) => [edit.path, edit.to]))),
    );
  }
  if (!opts.apply) return;

  await transaction.commit();
  console.log(`[${opts.dataset}] changed ${docs.length} documents.`);
}

async function main(): Promise<void> {
  loadDotenv();
  const [dataset, flag] = process.argv.slice(2);
  if (dataset !== "staging" && dataset !== "production") {
    console.error("Usage: pnpm tsx scripts/tidy-label-copy.mts staging|production [--apply]");
    process.exit(2);
  }
  await run({ dataset, apply: flag === "--apply" });
}

if (isMainModule(import.meta.url)) {
  await main();
}
