import type { Metadata } from "next";
import Nav from "../Nav";

const articles = [
  {
    title: "Как понять, что автомобилю нужна восстановительная полировка",
    text: "Разбираем голограммы, риски, замеры ЛКП и ситуации, когда достаточно финишной подготовки.",
  },
  {
    title: "PPF или керамика: что выбрать для защиты кузова",
    text: "Пленка защищает от сколов, керамика облегчает мойку и добавляет блеск. Часто лучше работает комбинация.",
  },
  {
    title: "Почему химчистку салона важно сушить правильно",
    text: "Неправильная сушка может оставить запахи и разводы. Показываем, как выглядит корректный процесс.",
  },
];

export const metadata: Metadata = {
  title: "Блог",
  description: "Полезные статьи про СТО, детейлинг, полировку авто, химчистку салона, PPF, керамику и тонировку.",
};

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Блог</p>
        <h1>Полезные статьи для владельцев авто</h1>
        <p>SEO-раздел под запросы про СТО, детейлинг, полировку, химчистку, оклейку пленкой, керамику и тонировку.</p>
        <div className="blog-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.title}>
              <h3>{article.title}</h3>
              <p>{article.text}</p>
              <a href="#">Читать</a>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
