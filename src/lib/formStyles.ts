const invalidBorderClasses =
  "aria-invalid:border-red-700 aria-invalid:focus:border-red-700 transition-colors";

export const inputClasses =
  `peer bg-white/50 border border-j-border-subtle rounded-lg px-4 pt-6 pb-2 min-h-14 font-body text-base text-j-text focus:outline-none focus:border-j-text-gold ${invalidBorderClasses} w-full placeholder:text-transparent focus:placeholder:text-j-text-muted`;

const floatingLabelBase =
  "pointer-events-none absolute left-4 z-[1] origin-left font-body text-sm text-j-text-gold scale-[0.93] transition-[transform,color] duration-150 motion-reduce:transition-none peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-j-text-muted peer-focus:scale-[0.93] peer-focus:text-j-text-gold peer-disabled:opacity-60";

export const floatingLabelClasses =
  `${floatingLabelBase} top-[1.125rem] -translate-y-3 peer-focus:-translate-y-3`;

export const floatingLabelMultilineClasses =
  `${floatingLabelBase} top-4 -translate-y-2.5 peer-focus:-translate-y-2.5`;

export const labelClasses =
  "font-body text-sm text-j-text-muted mb-2 block";

export const errorClasses = "font-body text-sm text-red-700";

export const errorClassesSmall = "font-body text-xs text-red-700";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string) {
  return EMAIL_REGEX.test(value.trim());
}
