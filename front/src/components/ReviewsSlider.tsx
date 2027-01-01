import { useTranslation } from "react-i18next";

interface Review {
  id: number;
  author: string;
  handle: string;
  date: string;
  text: string;
  source: string;
}

export function ReviewsSlider() {
  const { t } = useTranslation();
  const reviews = t("reviews", { returnObjects: true }) as Review[];

  if (!Array.isArray(reviews)) return null;

  return (
    <section className="max-w-7xl w-full mx-auto px-4 py-6">
      <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="border-gold-gradient rounded-xl p-5 min-w-[280px] sm:min-w-[320px] max-w-[320px] snap-start shadow-sm flex flex-col justify-between bg-white"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-bold text-sm text-[#1F1E1B]">{review.author}</h3>
                  <p className="text-xs text-gray-500">
                    {review.handle} · {review.date}
                  </p>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-cream border border-[#C98F0F]/40 text-[#8A6208]">
                  {review.source}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-6 text-[#3A362E]">{review.text}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
              <span className="text-[#C98F0F]">★★★★★</span>
              <span className="text-[#C98F0F] font-medium">Review</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
