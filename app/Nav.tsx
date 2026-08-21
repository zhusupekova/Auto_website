import { whatsappHref } from "./data";

export default function Nav() {
  return (
    <header className="site-header">
      <a className="brand" href="/">
        <span>EC</span>
        Elite Car Care
      </a>
      <nav aria-label="Основная навигация">
        <a href="/uslugi">Услуги</a>
        <a href="/tseny">Пакеты</a>
        <a href="/raboty">Работы</a>
        <a href="/otzyvy">Отзывы</a>
        <a href="/o-kompanii">О компании</a>
        <a href="/kontakty">Контакты</a>
      </nav>
      <a className="header-cta" href={whatsappHref}>Записаться</a>
    </header>
  );
}
