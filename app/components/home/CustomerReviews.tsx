export interface CustomerReviewsProps {
  data?: {
    title?: string;
    subtitle?: string;
    [key: string]: unknown;
  };
}

const REVIEWS = [
  {
    author: 'خالد العتيبي',
    city: 'الرياض',
    product: 'بوكس اثيوبيات',
    quote:
      'بوكس اثيوبيات جبار بكل معنى الكلمة! خاصة أثيوبيا قوجي، الإيحاءات الفاكهية واضحة جداً والتغليف فخم ويصلح هدية.',
  },
  {
    author: 'نورة الشمري',
    city: 'جدة',
    product: 'كولمبيا عنب',
    quote:
      'كولمبيا عنب تجربة مختلفة فعلاً، نكهة العنب والحلاوة في الكوب ممتازة مع فلاتر تايمور. شحن سريع وخدمة راقية.',
  },
  {
    author: 'طارق الغامدي',
    city: 'الدمام',
    product: 'ميزان النانو + دوزنق كاب',
    quote:
      'ميزان القهوة الذكي النانو وبخاخ RDT فرقوا معي جداً في ضبط الإسبريسو الصباحي، والسعر مقارنة بالجودة ممتاز.',
  },
];

export function CustomerReviews({ data = {} }: CustomerReviewsProps) {
  return (
    <section className="container py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl sm:text-3xl font-black">
          {data.title || 'تجارب عشاق كافيين سيب'}
        </h2>
        <p className="text-sm opacity-75">
          {data.subtitle || 'تقييم 4.9 من 5 بناءً على طلبات موثقة في جميع مدن المملكة.'}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((review) => (
          <article
            key={review.author}
            className="rounded-2xl bg-brand-cream dark:bg-white/5 border border-brand-border dark:border-white/10 p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="text-brand-orange text-sm tracking-widest" aria-label="5 stars">
                ★★★★★
              </div>
              <p className="text-sm leading-relaxed opacity-90">«{review.quote}»</p>
            </div>
            <div className="pt-4 border-t border-brand-border dark:border-white/10 flex items-center justify-between text-xs">
              <span className="font-bold">
                {review.author} · {review.city}
              </span>
              <span className="text-brand-orange font-semibold">{review.product}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
