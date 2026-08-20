import type { Metadata } from "next";
import Nav from "../Nav";
import { packages, whatsappFor } from "../data";

export const metadata: Metadata = {
  title: "Цены и пакеты",
  description: "Пакеты детейлинга, защиты кузова, полировки, химчистки и комплексного ухода с ценами от.",
};

export default function PricesPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Цены</p>
        <h1>Пакеты услуг</h1>
        <p>Стоимость фиксируем после осмотра. Ниже ориентиры, которые помогают быстро выбрать подходящий объем работ.</p>
        <div className="package-grid">
          {packages.map((pack) => (
            <article className="package-card" key={pack.name}>
              <h3>{pack.name}</h3>
              <p>{pack.duration}</p>
              <ul>{pack.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <strong>{pack.price} сом</strong>
              <a className="button primary" href={whatsappFor(pack.name)}>Рассчитать пакет</a>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
