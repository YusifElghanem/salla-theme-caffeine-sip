import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

export interface BrandMarqueeProps {
  data?: {
    items_text?: string;
    [key: string]: unknown;
  };
}

const DEFAULT_ITEMS = [
  'تحميص طازج يومياً في السعودية',
  'شحن مبرد مجاني فوق 199 ر.س',
  'بوكس اثيوبيات خصم 30%',
  'بوكس كلاسيك خصم 34%',
  'أدوات الباريستا الذكية',
  'أثيوبيا قوجي · كولمبيا عنب · البرازيل كندر ويفر',
];

export function BrandMarquee({ data = {} }: BrandMarqueeProps) {
  const { locale } = useTranslation();
  const raw = data.items_text?.trim();
  const items = raw
    ? raw
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean)
    : DEFAULT_ITEMS;

  const isRtl = locale === 'ar';

  return (
    <section
      aria-label="Brand highlights"
      className="bg-brand-orange text-white py-3 overflow-hidden border-y border-black/10 select-none"
    >
      <div
        className={`flex w-max gap-8 whitespace-nowrap ${
          isRtl ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
        }`}
      >
        {[...items, ...items].map((item, index) => (
          <span key={index} className="inline-flex items-center gap-8 text-xs sm:text-sm font-bold">
            <span>{item}</span>
            <span className="opacity-60">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
