import type { Metadata } from "next";
import Nav from "../Nav";
import { address, instagramHref, phone, routeHref, telegramHref, whatsappHref } from "../data";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Адрес, график работы, телефон, WhatsApp, Instagram и маршрут до СТО и детейлинг-центра.",
};

export default function ContactsPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Контакты</p>
        <h1>Запишитесь на осмотр или расчет</h1>
        <div className="simple-grid">
          <section className="simple-card">
            <h3>Адрес</h3>
            <p>{address}</p>
            <p>Ежедневно 09:00-20:00</p>
          </section>
          <section className="simple-card">
            <h3>Связь</h3>
            <p>{phone}</p>
            <p><a href={whatsappHref}>WhatsApp</a></p>
            <p><a href={instagramHref}>Instagram</a> · <a href={telegramHref}>Telegram</a></p>
          </section>
          <section className="map-card">
            <p>Карта и маршрут до центра</p>
            <a className="button secondary" href={routeHref}>Построить маршрут</a>
          </section>
        </div>
      </main>
    </>
  );
}
