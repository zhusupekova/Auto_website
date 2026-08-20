import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Керамика авто Бишкек - защитное покрытие кузова",
  description: "Керамическое покрытие авто в Бишкеке: блеск, гидрофоб, защита ЛКП и простой уход после подготовки кузова.",
};

export default function Page() {
  return <SeoLanding slug="keramika-avto-bishkek" />;
}
