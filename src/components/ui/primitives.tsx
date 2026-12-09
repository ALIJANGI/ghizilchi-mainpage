import type { ComponentProps, ReactNode } from "react";
import { ScrollReveal } from "./scroll-reveal";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`} {...props} />;
}

export function Section({
  id,
  labelledBy,
  className = "",
  children,
}: {
  id?: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`page-section scroll-mt-20 py-16 md:py-24 ${className}`}
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {children}
      </ScrollReveal>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="section-heading mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <h2 id={id} className="text-3xl font-extrabold leading-snug text-brand-950 md:text-4xl">
        {title}
      </h2>
      <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-accent" />
      {subtitle ? <p className="mt-4 leading-8 text-brand-800/80">{subtitle}</p> : null}
    </header>
  );
}
