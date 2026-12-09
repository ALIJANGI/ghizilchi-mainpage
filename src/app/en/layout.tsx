import type { ReactNode } from "react";
import { LocaleShell } from "@/components/locale-shell";

export { viewport } from "@/components/locale-shell";

export default function EnLayout({ children }: { children: ReactNode }) {
  return <LocaleShell locale="en">{children}</LocaleShell>;
}
