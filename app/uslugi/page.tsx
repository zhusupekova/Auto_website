import type { Metadata } from "next";
import Nav from "../Nav";
import { services, whatsappHref } from "../data";

export const metadata: Metadata = {
  title: "Услуги СТО и детейлинга",
  description: "Диагностика, ТО, ремонт авто, полировка, химчистка, керамика, PPF, тонировка и комплексный уход.",
};

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Услуги</p>
        <h1>СТО, детейлинг и защита автомобиля</h1>
        <p>Подберем работы под состояние автомобиля, согласуем смету и сроки до начала работ.</p>
        <div className="simple-grid">
          {services.map((service) => (
            <article className="simple-card" key={service.slug}>
              <img src={service.image} alt={service.title} />
              <h3>{service.title}</h3>
              <p>{service.lead}</p>
              <strong>{service.price} сом</strong>
              <p><a href={`/uslugi/${service.slug}`}>Подробнее</a> · <a href={whatsappHref}>WhatsApp</a></p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
