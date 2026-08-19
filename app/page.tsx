import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "СТО и детейлинг-центр полного цикла",
  description:
    "Ремонт, обслуживание, полировка, химчистка, керамика, PPF, тонировка и премиальный уход за автомобилем.",
};

export default function Home() {
  return <HomeClient />;
}
