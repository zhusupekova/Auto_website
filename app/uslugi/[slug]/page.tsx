import type { Metadata } from "next";
import Nav from "../../Nav";
import { services, whatsappHref } from "../../data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Услуга не найдена" };
  }

  return {
    title: `${service.title} - цена ${service.price} сом`,
    description: `${service.lead} ${service.details}`,
    openGraph: {
      title: service.title,
      description: service.lead,
      images: [{ url: service.image }],
    },
    twitter: {
      title: service.title,
      description: service.lead,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug) ?? services[0];

  return (
    <>
      <Nav />
      <main className="simple-page">
        <div className="simple-grid" style={{ gridTemplateColumns: "1.1fr .9fr" }}>
          <section>
            <p className="eyebrow">Услуга</p>
            <h1>{service.title}</h1>
            <p>{service.lead}</p>
            <p>{service.details}</p>
            <h3>Что входит</h3>
            <ul>
              <li>Осмотр автомобиля и фиксация состояния</li>
              <li>Подбор материалов и технологии под задачу</li>
              <li>Согласование сметы и сроков до начала</li>
              <li>Фото- и видеоотчет в WhatsApp</li>
              <li>Рекомендации по уходу после выдачи</li>
            </ul>
            <a className="button primary" href={whatsappHref}>Узнать точную стоимость</a>
          </section>
          <aside className="simple-card">
            <img src={service.image} alt={service.title} />
            <h3>Ориентир по цене</h3>
            <strong>{service.price} сом</strong>
            <p>Финальная стоимость зависит от класса авто, состояния и выбранных материалов.</p>
          </aside>
        </div>
      </main>
    </>
  );
}
