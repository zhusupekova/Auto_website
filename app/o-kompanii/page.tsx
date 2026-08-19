import type { Metadata } from "next";
import Nav from "../Nav";
import { images } from "../data";

export const metadata: Metadata = {
  title: "О компании",
  description: "О СТО и детейлинг-центре полного цикла: мастера, материалы, бокс, гарантия и подход к работе.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <div className="simple-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <section>
            <p className="eyebrow">О компании</p>
            <h1>Один центр для обслуживания, ремонта и премиального ухода</h1>
            <p>Мы работаем с автомобилями всех классов - от повседневных до премиальных. В основе подхода: осмотр, понятная смета, аккуратное выполнение и отчетность по этапам.</p>
            <p>Используем проверенные материалы, поддерживаем чистый оборудованный бокс и даем гарантию на выполненные работы.</p>
          </section>
          <img src={images.box} alt="Оборудованный детейлинг-бокс" style={{ borderRadius: 8, minHeight: 420 }} />
        </div>
      </main>
    </>
  );
}
