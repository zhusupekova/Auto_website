import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Детейлинг Бишкек - полировка, химчистка, PPF, керамика",
  description: "Детейлинг в Бишкеке: полировка, химчистка салона, оклейка пленкой, керамика, защита кузова и премиальный уход.",
};

export default function Page() {
  return <SeoLanding slug="deteyling-bishkek" />;
}
