import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

const styles = {
  primary:
    "bg-gradient-to-l from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-950/40 hover:from-brand-500 hover:to-brand-700",
  light: "bg-white text-brand-800 hover:bg-brand-50",
  ghost: "border border-brand-300 text-brand-800 hover:bg-brand-50",
} as const;

const base =
  "action-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 sm:text-base";

type Variant = keyof typeof styles;

/** Internal (localized) link styled as a button. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${styles[variant]} ${className}`} {...props} />;
}

/** External link styled as a button. */
export function ExternalButton({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
