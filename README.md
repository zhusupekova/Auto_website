# Elite Car Care Bishkek

Многостраничный сайт для СТО и детейлинг-центра в Бишкеке. Проект сделан как SEO-ориентированный сайт услуг с отдельными страницами под детейлинг, полировку, тонировку, керамику, химчистку, оклейку пленкой и СТО.

Live demo:
https://zhusupekova.github.io/Auto_website/

## Возможности

- главная страница с услугами, преимуществами и CTA;
- отдельные SEO-страницы для ключевых услуг;
- страницы `О компании`, `Работы`, `Отзывы`, `Пакеты`, `Контакты`;
- адаптивная верстка для мобильных и десктопа;
- Open Graph изображение для превью ссылок;
- структура контента вынесена в `app/data.ts`.

## Стек

- React
- TypeScript
- Vinext
- CSS
- lucide-react

## Запуск локально

Требуется Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

## Проверка сборки

```bash
npm run build
npm test
```

## Важные файлы

```text
app/page.tsx
app/HomeClient.tsx
app/data.ts
app/globals.css
app/uslugi/[slug]/page.tsx
app/contacts/page.tsx
app/raboty/page.tsx
```
