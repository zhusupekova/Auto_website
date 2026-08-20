import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "СТО Бишкек - диагностика, ТО и ремонт авто",
  description: "СТО в Бишкеке: диагностика, ремонт авто, техническое обслуживание, смета до начала работ и запись через WhatsApp.",
};

export default function Page() {
  return <SeoLanding slug="sto-bishkek" />;
}
