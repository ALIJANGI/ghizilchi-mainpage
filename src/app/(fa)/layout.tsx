import type { ReactNode } from "react";
import { LocaleShell } from "@/components/locale-shell";

export { viewport } from "@/components/locale-shell";

export default function FaLayout({ children }: { children: ReactNode }) {
  return <LocaleShell locale="fa">{children}</LocaleShell>;
}
