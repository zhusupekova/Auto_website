import type { Metadata } from "next";
import { SeoLanding } from "../SeoLanding";

export const metadata: Metadata = {
  title: "Химчистка салона Бишкек - глубокая чистка авто",
  description: "Химчистка салона авто в Бишкеке: кожа, ткань, потолок, пластик, багажник, удаление загрязнений и запахов.",
};

export default function Page() {
  return <SeoLanding slug="himchistka-salona-bishkek" />;
}
