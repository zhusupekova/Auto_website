export const city = "Бишкеке";
export const address = "г. Бишкек, ул. Токтогула, 125";
export const phone = "+996 555 12 34 56";
export const instagramHref = "https://instagram.com/monaco.care.kg";
export const telegramHref = "https://t.me/monaco_care_kg";
export const routeHref =
  "https://www.google.com/maps/search/?api=1&query=%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%2C%20%D1%83%D0%BB.%20%D0%A2%D0%BE%D0%BA%D1%82%D0%BE%D0%B3%D1%83%D0%BB%D0%B0%2C%20125";
export const whatsappHref =
  "https://wa.me/996555123456?text=%D0%A1%D0%B0%D0%BB%D0%B0%D0%BC%2C%20%D1%85%D0%BE%D1%87%D1%83%20%D1%80%D0%B0%D1%81%D1%81%D1%87%D0%B8%D1%82%D0%B0%D1%82%D1%8C%20%D1%81%D1%82%D0%BE%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C%20%D1%80%D0%B0%D0%B1%D0%BE%D1%82";

export const images = {
  hero:
    "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=2200&q=85",
  box: "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=1600&q=85",
  service:
    "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1400&q=85",
  polish:
    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1400&q=85",
  interior:
    "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1400&q=85",
  film: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85",
  tint: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85",
  wash: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1400&q=85",
};

export const services = [
  {
    slug: "diagnostika-i-remont",
    title: "Диагностика и ремонт",
    price: "от 3 000",
    image: images.service,
    lead: "Компьютерная диагностика, ходовая, тормозная система, электрика и точечный ремонт без лишних работ.",
    details:
      "Проводим осмотр, фиксируем причину неисправности, согласуем смету и сроки до начала работ. Вы получаете понятные рекомендации и фотоотчет в WhatsApp.",
  },
  {
    slug: "tehnicheskoe-obsluzhivanie",
    title: "Техническое обслуживание",
    price: "от 5 000",
    image: images.box,
    lead: "Регламентное ТО, масла, фильтры, жидкости, свечи, тормозные колодки и сезонная подготовка.",
    details:
      "Работаем с проверенными расходниками и подбираем материалы под марку, пробег и стиль эксплуатации автомобиля.",
  },
  {
    slug: "polirovka-kuzova",
    title: "Полировка кузова",
    price: "от 25 000",
    image: images.polish,
    lead: "Восстановительная и финишная полировка с замерами ЛКП, удалением голограмм и мелких рисок.",
    details:
      "Возвращаем глубину цвета и блеск без агрессивного снятия лака. После работ рекомендуем защитное покрытие.",
  },
  {
    slug: "himchistka-salona",
    title: "Химчистка салона",
    price: "от 18 000",
    image: images.interior,
    lead: "Глубокая чистка ткани, кожи, пластика, потолка и багажника с бережной сушкой.",
    details:
      "Удаляем загрязнения, запахи и следы эксплуатации. Материалы подбираются под покрытие и состояние салона.",
  },
  {
    slug: "keramicheskoe-pokrytie",
    title: "Керамическое покрытие",
    price: "от 45 000",
    image: images.polish,
    lead: "Защитное покрытие для блеска, гидрофоба и более простой мойки после подготовки кузова.",
    details:
      "Перед нанесением проводим мойку, очистку и финишную подготовку. Гарантия зависит от выбранного состава.",
  },
  {
    slug: "okleyka-poliuretanovoy-plenkoy",
    title: "Оклейка полиуретановой пленкой",
    price: "от 80 000",
    image: images.film,
    lead: "Защита зон риска или полного кузова прозрачной PPF-пленкой с аккуратной подвороткой краев.",
    details:
      "Используем лекала и ручную подгонку там, где это дает лучший результат. Показываем каждый этап в отчете.",
  },
  {
    slug: "tonirovka",
    title: "Тонировка",
    price: "от 12 000",
    image: images.tint,
    lead: "Тонировка стекол, атермальные пленки и подбор светопропускаемости под задачу клиента.",
    details:
      "Работаем чисто, без мусора под пленкой, с ровным краем и соблюдением требований к эксплуатации.",
  },
  {
    slug: "shumoizolyatsiya",
    title: "Шумоизоляция",
    price: "от 60 000",
    image: images.interior,
    lead: "Двери, арки, багажник, пол и комплексная шумоизоляция для тише поездок и плотнее звучания аудио.",
    details:
      "Разбираем салон аккуратно, фиксируем крепеж, используем материалы нужной толщины без перегруза автомобиля.",
  },
  {
    slug: "vosstanovlenie-salona",
    title: "Ремонт и восстановление салона",
    price: "от 15 000",
    image: images.interior,
    lead: "Локальный ремонт кожи, пластика, руля, сидений и восстановление изношенных элементов.",
    details:
      "Подбираем цвет и фактуру, делаем тестовый участок и согласуем ожидаемый результат до старта.",
  },
  {
    slug: "moyka-i-kompleksnyy-uhod",
    title: "Мойка и комплексный уход",
    price: "от 4 000",
    image: images.wash,
    lead: "Двухфазная мойка, уход за дисками, пластиком, стеклами, резиной и быстрые защитные составы.",
    details:
      "Подходит для регулярного ухода после детейлинга и перед важной поездкой или продажей автомобиля.",
  },
];

export const packages = [
  {
    name: "Базовый уход",
    price: "от 14 000",
    duration: "1 день",
    items: ["Двухфазная мойка", "Уборка салона", "Очистка дисков", "Защита пластика"],
  },
  {
    name: "Комплексный детейлинг",
    price: "от 65 000",
    duration: "2-3 дня",
    items: ["Химчистка салона", "Полировка кузова", "Очистка ЛКП", "Быстрая защита"],
  },
  {
    name: "Защита кузова",
    price: "от 120 000",
    duration: "3-5 дней",
    items: ["Подготовка кузова", "PPF зоны риска", "Керамика", "Отчет по этапам"],
  },
  {
    name: "Premium",
    price: "от 250 000",
    duration: "5-7 дней",
    items: ["Полная оклейка PPF", "Керамика дисков и стекол", "Детейлинг салона", "12 месяцев гарантии"],
  },
];

export const projects = [
  {
    car: "BMW X5",
    type: "Полировка",
    duration: "2 дня",
    result: "Убрали голограммы, восстановили глубину черного цвета, нанесли керамику.",
    image: images.polish,
  },
  {
    car: "Mercedes-Benz GLE",
    type: "Оклейка пленкой",
    duration: "4 дня",
    result: "Защитили капот, бампер, крылья, зеркала и зоны погрузки.",
    image: images.film,
  },
  {
    car: "Toyota Camry",
    type: "Химчистка",
    duration: "1 день",
    result: "Вернули салону чистый вид, удалили пятна и запахи после интенсивной эксплуатации.",
    image: images.interior,
  },
  {
    car: "Porsche Cayenne",
    type: "Тонировка",
    duration: "1 день",
    result: "Установили атермальную пленку с аккуратным краем и комфортом в жару.",
    image: images.tint,
  },
];

export const reviews = [
  {
    name: "Алексей, BMW X5",
    text: "Перед началом показали смету, в процессе присылали видео. Машину забрал без сюрпризов по цене и срокам.",
  },
  {
    name: "Марина, Lexus RX",
    text: "Делала химчистку и керамику. Салон стал как после покупки, кузов моется заметно легче.",
  },
  {
    name: "Данияр, Mercedes GLE",
    text: "Оклеили зоны риска пленкой. Края аккуратные, отчет был каждый день, гарантию выдали сразу.",
  },
];
