import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-main",
  subsets: ["latin", "cyrillic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const proto = headerList.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${proto}://${host}`);

  return {
    metadataBase,
    title: {
      default: "Elite Car Care Bishkek - СТО и детейлинг-центр",
      template: "%s | Elite Car Care",
    },
    description:
      "СТО и детейлинг полного цикла в Бишкеке: ремонт авто, ТО, полировка, химчистка, керамика, оклейка пленкой и тонировка.",
    keywords: [
      "СТО",
      "детейлинг",
      "полировка авто",
      "химчистка салона",
      "оклейка пленкой",
      "керамика",
      "тонировка",
      "ремонт авто",
      "СТО Бишкек",
      "детейлинг Бишкек",
      "автосервис Кыргызстан",
    ],
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Elite Car Care Bishkek - СТО и детейлинг-центр",
      description:
        "Ремонт, обслуживание, защита кузова и премиальный уход за автомобилем в Бишкеке.",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Elite Car Care Bishkek - СТО и детейлинг-центр",
      description:
        "Ремонт, обслуживание, защита кузова и премиальный уход за автомобилем в Бишкеке.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable}`}>{children}</body>
    </html>
  );
}
