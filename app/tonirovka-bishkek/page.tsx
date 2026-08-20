import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Тонировка Бишкек - тонировочные и атермальные пленки",
  description: "Тонировка авто в Бишкеке: подбор пленки, аккуратная установка, атермальные решения и комфорт в жару.",
};

export default function Page() {
  return <SeoLanding slug="tonirovka-bishkek" />;
}
