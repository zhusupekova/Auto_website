import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Оклейка пленкой Бишкек - PPF защита кузова",
  description: "Оклейка авто полиуретановой пленкой в Бишкеке: защита зон риска и полного кузова от сколов и пескоструя.",
};

export default function Page() {
  return <SeoLanding slug="okleyka-plenkoy-bishkek" />;
}
