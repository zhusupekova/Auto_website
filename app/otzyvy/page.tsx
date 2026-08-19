import type { Metadata } from "next";
import Nav from "../Nav";
import { reviews } from "../data";

export const metadata: Metadata = {
  title: "Отзывы клиентов",
  description: "Отзывы клиентов о СТО, детейлинге, полировке, химчистке, оклейке пленкой и ремонте авто.",
};

export default function ReviewsPage() {
  return (
    <>
      <Nav />
      <main className="simple-page">
        <p className="eyebrow">Отзывы</p>
        <h1>Доверие строится на прозрачности</h1>
        <p>Отправляем фото- и видеоотчеты, согласуем смету и не меняем сроки без объяснения причины.</p>
        <div className="review-grid">
          {reviews.map((review) => (
            <blockquote key={review.name}>
              <p>“{review.text}”</p>
              <cite>{review.name}</cite>
            </blockquote>
          ))}
        </div>
      </main>
    </>
  );
}
