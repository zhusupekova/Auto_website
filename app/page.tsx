import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "СТО и детейлинг-центр полного цикла",
  description:
    "СТО и детейлинг в Бишкеке: ремонт, обслуживание, полировка, химчистка, керамика, PPF, тонировка и премиальный уход.",
};

export default function Home() {
  return <HomeClient />;
}
