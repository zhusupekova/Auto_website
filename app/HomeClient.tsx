"use client";

import { useMemo, useState } from "react";
import {
  address,
  city,
  guarantees,
  images,
  instagramHref,
  materials,
  packages,
  phone,
  popularCars,
  projects,
  reviews,
  routeHref,
  services,
  telegramHref,
  whatsappFor,
  whatsappHref,
} from "./data";

const filters = ["Все", "Полировка", "Химчистка", "Оклейка пленкой", "Тонировка"];

export default function HomeClient() {
  const [filter, setFilter] = useState("Все");
  const [beforeAfter, setBeforeAfter] = useState(52);
  const [quiz, setQuiz] = useState({ car: "седан", service: "полировка", condition: "обычное" });

  const filteredProjects = useMemo(
    () => (filter === "Все" ? projects : projects.filter((project) => project.type === filter)),
    [filter],
  );

  const estimate = useMemo(() => {
    const base = quiz.service === "ppf" ? 80000 : quiz.service === "ceramic" ? 45000 : quiz.service === "clean" ? 18000 : 25000;
    const car = quiz.car === "suv" ? 1.35 : quiz.car === "premium" ? 1.7 : 1;
    const condition = quiz.condition === "heavy" ? 1.35 : quiz.condition === "new" ? 0.9 : 1;
    return Math.round((base * car * condition) / 1000) * 1000;
  }, [quiz]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/">
          <span>EC</span>
          Elite Car Care
        </a>
        <nav aria-label="Основная навигация">
          <a href="/uslugi">Услуги</a>
          <a href="/tseny">Цены</a>
          <a href="/raboty">Работы</a>
          <a href="/otzyvy">Отзывы</a>
          <a href="/kontakty">Контакты</a>
        </nav>
        <a className="header-phone" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
        <a className="header-cta" href={whatsappHref}>Записаться</a>
      </header>

      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,11,14,.88), rgba(9,11,14,.54), rgba(9,11,14,.2)), url(${images.hero})` }}>
        <div className="hero-inner">
          <p className="eyebrow">СТО • Детейлинг • Защита кузова</p>
          <h1>СТО и детейлинг-центр полного цикла</h1>
          <p className="hero-copy">Ремонт, обслуживание, защита кузова и премиальный уход за автомобилем в Бишкеке</p>
          <div className="hero-actions">
            <a className="button primary" href={whatsappHref}>Записаться в WhatsApp</a>
            <a className="button secondary" href="#calculator">Рассчитать стоимость</a>
            <a className="button ghost" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>Позвонить {phone}</a>
          </div>
          <div className="hero-note">
            <strong>Бишкек</strong>
            <span>Осмотр в боксе, смета до начала работ, отчет по этапам</span>
          </div>
          <div className="proof-row">
            {["Гарантия до 12 месяцев", "Фото- и видеоотчет", "Смета до старта", "Авто всех классов"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        {["5000+ авто", "8+ лет опыта", "1000+ отзывов", "12 месяцев гарантии"].map((item) => (
          <strong key={item}>{item}</strong>
        ))}
      </section>

      <section className="section" id="services">
        <div className="section-head">
          <p className="eyebrow">Услуги</p>
          <h2>Все работы в одном центре</h2>
          <p>Согласуем смету и сроки до начала работ. Вы видите каждый этап: отправляем фото- и видеоотчет в WhatsApp.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.slug}>
              <img src={service.image} alt={service.title} />
              <div>
                <h3>{service.title}</h3>
                <p>{service.lead}</p>
                <div className="service-meta">
                  <span>{service.duration}</span>
                  <span>{service.material}</span>
                </div>
                <div className="card-foot">
                  <strong>{service.price} сом</strong>
                  <a href={whatsappFor(service.title)}>Рассчитать</a>
                </div>
                <a className="details-link" href={`/uslugi/${service.slug}`}>Подробнее об услуге</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dark-section">
        <div className="section-head">
          <p className="eyebrow">Почему выбирают нас</p>
          <h2>Премиальный подход без лишнего пафоса</h2>
        </div>
        <div className="why-grid">
          {[
            "Прозрачная смета до начала работ",
            "Фото- и видеоотчет в WhatsApp",
            "Проверенные материалы",
            "Гарантия на услуги",
            "Чистый оборудованный бокс",
            "Индивидуальный подход к каждому авто",
          ].map((item) => (
            <div className="why-item" key={item}><span />{item}</div>
          ))}
        </div>
      </section>

      <section className="proof-section">
        <div className="section-head">
          <p className="eyebrow">Доказательства</p>
          <h2>Что снижает риск для клиента</h2>
          <p>Перед началом работ показываем состояние авто, объясняем варианты и фиксируем согласованный объем.</p>
        </div>
        <div className="proof-card-grid">
          {guarantees.map((item) => (
            <article className="proof-card" key={item}>
              <span>✓</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Пакеты</p>
          <h2>Готовые комплексы под задачу</h2>
        </div>
        <div className="package-grid">
          {packages.map((pack) => (
            <article className="package-card" key={pack.name}>
              <h3>{pack.name}</h3>
              <p>{pack.duration}</p>
              <ul>{pack.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <strong>{pack.price} сом</strong>
              <a className="button primary" href={whatsappFor(pack.name)}>Выбрать пакет</a>
            </article>
          ))}
        </div>
      </section>

      <section className="materials-section">
        <div>
          <p className="eyebrow">Материалы</p>
          <h2>Работаем с понятными технологиями, а не “магией детейлинга”</h2>
          <p>Для каждого авто подбираем материалы под состояние, бюджет и ожидаемый срок защиты.</p>
        </div>
        <div className="materials-grid">
          {materials.map((item) => (
            <article className="material-card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cars-band">
        <p className="eyebrow">Авто в Бишкеке</p>
        <h2>Часто работаем с популярными моделями Кыргызстана</h2>
        <div>
          {popularCars.map((car) => <span key={car}>{car}</span>)}
        </div>
      </section>

      <section className="comparison-section">
        <div className="comparison-copy">
          <p className="eyebrow">До / после</p>
          <h2>Результат виден на кузове, в салоне и в деталях</h2>
          <p>Интерактивный пример показывает разницу после полировки, химчистки, оклейки пленкой и восстановления салона.</p>
          <div className="tabs">
            {["Полировка", "Химчистка", "Оклейка пленкой", "Салон"].map((item) => <button key={item}>{item}</button>)}
          </div>
        </div>
        <div className="before-after">
          <img src={images.service} alt="Автомобиль до работ" />
          <div className="after-layer" style={{ width: `${beforeAfter}%` }}>
            <img src={images.polish} alt="Автомобиль после работ" />
          </div>
          <input aria-label="Сравнить до и после" type="range" min="5" max="95" value={beforeAfter} onChange={(event) => setBeforeAfter(Number(event.target.value))} />
        </div>
      </section>

      <section className="section" id="portfolio">
        <div className="section-head">
          <p className="eyebrow">Портфолио</p>
          <h2>Реальные работы</h2>
        </div>
        <div className="filter-row">
          {filters.map((item) => (
            <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>
          ))}
        </div>
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.car}>
              <img src={project.image} alt={project.car} />
              <div>
                <span>{project.type} • {project.duration}</span>
                <h3>{project.car}</h3>
                <p>{project.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="trust-section">
        <div>
          <p className="eyebrow">Отзывы и доверие</p>
          <h2>Клиенты возвращаются за понятным процессом</h2>
          <div className="rating-links">
            <a href="https://2gis.kg/bishkek/search/детейлинг">2GIS 4.9</a>
            <a href={routeHref}>Google Maps 4.8</a>
            <a href={instagramHref}>Instagram работы</a>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <blockquote key={review.name}>
              <p>“{review.text}”</p>
              <cite>{review.name}</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section process">
        <div className="section-head">
          <p className="eyebrow">Процесс</p>
          <h2>4 шага до готового автомобиля</h2>
        </div>
        <div className="steps">
          {["Оставляете заявку", "Проводим осмотр и расчет", "Выполняем работы с отчетом", "Передаем авто и даем рекомендации"].map((item, index) => (
            <div className="step" key={item}><span>{index + 1}</span><h3>{item}</h3></div>
          ))}
        </div>
      </section>

      <section className="calculator" id="calculator">
        <div>
          <p className="eyebrow">Онлайн-запись</p>
          <h2>Рассчитать стоимость и записаться</h2>
          <p>Оставьте данные или напишите в WhatsApp. Перед началом работ согласуем смету и сроки.</p>
          <div className="quiz-box">
            <label>Автомобиль
              <select value={quiz.car} onChange={(event) => setQuiz({ ...quiz, car: event.target.value })}>
                <option value="sedan">Седан / хэтчбек</option>
                <option value="suv">Кроссовер / SUV</option>
                <option value="premium">Премиум / большой кузов</option>
              </select>
            </label>
            <label>Услуга
              <select value={quiz.service} onChange={(event) => setQuiz({ ...quiz, service: event.target.value })}>
                <option value="polish">Полировка</option>
                <option value="clean">Химчистка</option>
                <option value="ceramic">Керамика</option>
                <option value="ppf">Оклейка PPF</option>
              </select>
            </label>
            <label>Состояние
              <select value={quiz.condition} onChange={(event) => setQuiz({ ...quiz, condition: event.target.value })}>
                <option value="new">Легкое</option>
                <option value="ordinary">Обычное</option>
                <option value="heavy">Сложное</option>
              </select>
            </label>
            <strong>Ориентир: от {estimate.toLocaleString("ru-RU")} сом</strong>
          </div>
        </div>
        <form className="lead-form">
          <input placeholder="Имя" aria-label="Имя" />
          <input placeholder="Телефон" aria-label="Телефон" />
          <input placeholder="Марка и модель авто" aria-label="Марка и модель авто" />
          <select aria-label="Интересующая услуга"><option>Интересующая услуга</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}</select>
          <textarea placeholder="Что хотите сделать с авто?" aria-label="Что хотите сделать с авто?" />
          <a className="button primary" href={whatsappHref}>Отправить в WhatsApp</a>
          <div className="contact-buttons">
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>Позвонить</a>
            <a href={instagramHref}>Instagram</a>
            <a href={telegramHref}>Telegram</a>
          </div>
        </form>
      </section>

      <footer className="footer" id="contacts">
        <div>
          <a className="brand" href="/"><span>EC</span> Elite Car Care</a>
          <p>СТО, детейлинг, полировка авто, химчистка салона, оклейка пленкой, керамика, тонировка и ремонт авто в {city}, Кыргызстан.</p>
        </div>
        <div>
          <h3>Контакты</h3>
          <p>Адрес: {address}</p>
          <p>График: ежедневно 09:00-20:00</p>
          <p>{phone}</p>
          <a href={whatsappHref}>WhatsApp</a>
        </div>
        <div className="map-card">
          <p>Карта и маршрут</p>
          <a className="button secondary" href={routeHref}>Построить маршрут</a>
        </div>
      </footer>
      <a className="mobile-whatsapp" href={whatsappHref}>WhatsApp</a>
      <nav className="mobile-action-bar" aria-label="Быстрая связь">
        <a href={whatsappHref}>WhatsApp</a>
        <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>Позвонить</a>
        <a href="#calculator">Расчет</a>
      </nav>
    </main>
  );
}
