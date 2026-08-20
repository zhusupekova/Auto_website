import type { Metadata } from "next";
import Nav from "../../Nav";
import { guarantees, services, whatsappFor } from "../../data";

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
            <div className="service-detail-meta">
              <span>Срок: {service.duration}</span>
              <span>Материалы: {service.material}</span>
              <span>Город: Бишкек</span>
            </div>
            <h3>Что входит</h3>
            <ul>
              <li>Осмотр автомобиля и фиксация состояния</li>
              <li>Подбор материалов и технологии под задачу</li>
              <li>Согласование сметы и сроков до начала</li>
              <li>Фото- и видеоотчет в WhatsApp</li>
              <li>Рекомендации по уходу после выдачи</li>
            </ul>
            <h3>Гарантии и прозрачность</h3>
            <ul>
              {guarantees.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="faq-block">
              <h3>Частые вопросы</h3>
              <details>
                <summary>Почему цена указана “от”?</summary>
                <p>Финальная стоимость зависит от класса автомобиля, состояния, выбранных материалов и объема работ. Смету согласуем до старта.</p>
              </details>
              <details>
                <summary>Можно ли отправить фото авто для оценки?</summary>
                <p>Да. Напишите в WhatsApp и отправьте фото кузова, салона или проблемной зоны. Мы дадим предварительный ориентир.</p>
              </details>
              <details>
                <summary>Вы работаете с премиальными авто?</summary>
                <p>Да. Работаем с автомобилями всех классов: от повседневных моделей до Lexus, Mercedes-Benz, BMW, Range Rover и Porsche.</p>
              </details>
            </div>
            <a className="button primary" href={whatsappFor(service.title)}>Узнать точную стоимость</a>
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
