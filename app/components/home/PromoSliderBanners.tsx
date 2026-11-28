import { useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';

interface SlideItem {
  kicker?: string;
  title?: string;
  desc?: string;
  image?: string | null;
  cta_text?: string;
  cta_url?: string;
}

export interface PromoSliderBannersProps {
  data?: {
    slides?: SlideItem[];
    [key: string]: unknown;
  };
}

const FALLBACK_SLIDES: SlideItem[] = [
  {
    kicker: 'وفر 56 ر.س · خصم 30%',
    title: 'تغليف يليق بالهدية، وطعم يأسر الحواس',
    desc: 'بوكس اثيوبيات يجمع 3 محاصيل إثيوبية فاخرة بتحميص طازج وتغليف كافيين سيب الأنيق.',
    image: '/images/gift-bag.jpg',
    cta_text: 'اطلب بوكس اثيوبيات — 129 ر.س',
    cta_url: '/products',
  },
  {
    kicker: 'خصم 34% · وفر 52 ر.س',
    title: 'كل رشفة لها عمق... ابدأ يومك ببوكس كلاسيك',
    desc: 'ثلاث محاصيل كلاسيكية بقوام غني وحلاوة الشوكولاتة والكراميل لعشاق الإسبريسو واللاتيه.',
    image: '/images/cups-floating.jpg',
    cta_text: 'اطلب بوكس كلاسيك — 99 ر.س',
    cta_url: '/products',
  },
  {
    kicker: 'أدوات الباريستا الذكية · خصومات فورية',
    title: 'ارفع مستوى تحضيرك في البيت بدقة احترافية',
    desc: 'ميزان النانو الذكي ودوزنق كاب الرقمي مع محاصيلنا الطازجة لكوب مثالي كل يوم.',
    image: '/images/tote-bag.jpg',
    cta_text: 'تسوّق الأدوات الآن',
    cta_url: '/products',
  },
];

export function PromoSliderBanners({ data = {} }: PromoSliderBannersProps) {
  const slides = data.slides?.length ? data.slides : FALLBACK_SLIDES;
  const [active, setActive] = useState(0);
  const current = slides[active] ?? slides[0];

  return (
    <section className="container py-12 space-y-6">
      {/* Main Promo Slider */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-brand-dark via-[#2b150c] to-brand-terracotta text-white">
        <div className="grid lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
            {current.kicker && (
              <p className="text-xs font-bold text-brand-peach">{current.kicker}</p>
            )}
            <h2 className="text-2xl sm:text-4xl font-black leading-tight">{current.title}</h2>
            {current.desc && (
              <p className="text-sm text-white/80 leading-relaxed max-w-xl">{current.desc}</p>
            )}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={current.cta_url || '/products'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold transition-colors"
              >
                <span>{current.cta_text || 'تسوّق الآن'}</span>
                <i className="sicon-arrow-left text-xs" />
              </Link>
              <div className="flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === active ? 'w-7 bg-brand-orange' : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 h-64 lg:h-full min-h-[280px]">
            <img
              src={current.image || '/images/gift-bag.jpg'}
              alt={current.title || 'عرض كافيين سيب'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Dual Static Banners */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/products"
          className="group relative rounded-3xl overflow-hidden min-h-[220px] bg-brand-dark text-white p-7 flex flex-col justify-end"
        >
          <img
            src="/images/guji-bag-orange.jpg"
            alt="عبوات الكيلو 1kg"
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />
          <div className="relative z-10 space-y-1">
            <span className="text-xs font-bold text-brand-peach">توفير المقاهي والمنزل</span>
            <h3 className="text-xl font-extrabold">عبوات الكيلو الطازجة (1kg)</h3>
            <p className="text-xs text-white/80">أثيوبيا، كولومبيا والبرازيل بسعر اقتصادي</p>
          </div>
        </Link>

        <Link
          to="/products"
          className="group relative rounded-3xl overflow-hidden min-h-[220px] bg-brand-dark text-white p-7 flex flex-col justify-end"
        >
          <img
            src="/images/cups-trio.jpg"
            alt="محاصيل الفلتر والإيحاءات الفاكهية"
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />
          <div className="relative z-10 space-y-1">
            <span className="text-xs font-bold text-brand-peach">إيحاءات فاكهية واضحة</span>
            <h3 className="text-xl font-extrabold">محاصيل الفلتر V60 المختصة</h3>
            <p className="text-xs text-white/80">كولمبيا عنب · أثيوبيا قوجي · كوستاريكا</p>
          </div>
        </Link>
      </div>
    </section>
  );
}
