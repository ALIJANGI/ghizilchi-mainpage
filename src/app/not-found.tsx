import Link from "next/link";
import { Vazirmatn } from "next/font/google";
import fa from "@/messages/fa.json";
import "./globals.css";

const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazirmatn" });

export const metadata = { title: fa.Meta.notFoundTitle, robots: { index: false, follow: false } };

/** Global 404 (becomes 404.html in the static export). Persian only: the locale is unknown here. */
export default function NotFound() {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <main className="mx-auto max-w-xl px-6 py-32 text-center">
          <h1 className="text-3xl font-black">{fa.NotFound.title}</h1>
          <p className="mt-4 text-brand-800/80">{fa.NotFound.text}</p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand-700 px-6 font-bold text-white"
          >
            {fa.Common.backHome}
          </Link>
        </main>
      </body>
    </html>
  );
}
