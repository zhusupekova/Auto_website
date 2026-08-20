import Nav from "./Nav";
import { guarantees, materials, seoLandingPages, services, whatsappFor } from "./data";

type SeoSlug = keyof typeof seoLandingPages;

export function SeoLanding({ slug }: { slug: SeoSlug }) {
  const page = seoLandingPages[slug];
  const matchedService = services.find((service) => service.title === page.service);

  return (
    <>
      <Nav />
      <main className="simple-page seo-landing">
        <section className="seo-hero">
          <p className="eyebrow">Бишкек • Кыргызстан</p>
          <h1>{page.h1}</h1>
          <p>{page.lead}</p>
          <div className="hero-actions">
            <a className="button primary" href={whatsappFor(page.service)}>Рассчитать стоимость</a>
            <a className="button secondary" href="/kontakty">Контакты и маршрут</a>
          </div>
        </section>

        <section className="simple-grid">
          <article className="simple-card">
            <h3>Что входит</h3>
            <p>{matchedService?.details ?? "Проводим осмотр, согласуем смету и сроки до начала работ."}</p>
            <strong>{matchedService?.price ?? "от 3 000"} сом</strong>
          </article>
          <article className="simple-card">
            <h3>Срок</h3>
            <p>{matchedService?.duration ?? "от 1 дня"}</p>
            <p>Точный срок фиксируем после осмотра автомобиля.</p>
          </article>
          <article className="simple-card">
            <h3>Материалы</h3>
            <p>{matchedService?.material ?? materials[0].text}</p>
          </article>
        </section>

        <section className="seo-proof">
          {guarantees.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </section>
      </main>
    </>
  );
}
