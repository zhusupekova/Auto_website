import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Полировка авто Бишкек - восстановление блеска кузова",
  description: "Полировка авто в Бишкеке: восстановительная и финишная полировка, замер ЛКП, удаление голограмм и защита кузова.",
};

export default function Page() {
  return <SeoLanding slug="polirovka-avto-bishkek" />;
}
