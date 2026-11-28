import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

export interface HeroVideoProps {
  data?: {
    kicker?: string;
    title_line_1?: string;
    title_line_2?: string;
    subtitle?: string;
    video_url?: string;
    primary_cta_label?: string;
    primary_cta_url?: string;
    featured_badge?: string;
    featured_notes?: string;
    featured_price?: string;
    [key: string]: unknown;
  };
}

export function HeroVideo({ data = {} }: HeroVideoProps) {
  const { theme } = useTwilight();
  const { t } = useTranslation();

  const showCard = theme?.settings?.show_hero_product_card !== false;
  const kicker = data.kicker || t('caffeine.hero_kicker', 'محمصة سعودية للقهوة المختصة · تحميص طازج أسبوعياً');
  const titleLine1 = data.title_line_1 || t('caffeine.hero_title_1', 'اكتشف لذة القهوة');
  const titleLine2 = data.title_line_2 || t('caffeine.hero_title_2', 'مع كل رشفة');
  const subtitle =
    data.subtitle ||
    t(
      'caffeine.hero_subtitle',
      'محاصيل فاخرة من إثيوبيا، كولومبيا، البرازيل وكوستاريكا، محمّصة يومياً لتصل إليك بكامل وضوح الإيحاءات.'
    );
  const videoUrl = data.video_url || 'https://assets.mixkit.co/videos/41858/41858-720.mp4';
  const primaryLabel = data.primary_cta_label || t('caffeine.shop_roasts', 'تسوّق المحاصيل');
  const primaryUrl = data.primary_cta_url || '/products';

  return (
    <section className="relative min-h-[540px] lg:min-h-[640px] bg-brand-dark text-brand-ivory overflow-hidden flex items-center">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/guji-bag-dark.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/35" />

      <div className="container relative z-10 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className={showCard ? 'lg:col-span-7 space-y-6' : 'lg:col-span-10 space-y-6'}>
            <p className="text-xs sm:text-sm font-semibold text-brand-peach tracking-wide">
              {kicker}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight">
              <span className="block text-brand-ivory">{titleLine1}</span>
              <span className="block text-brand-orange mt-1">{titleLine2}</span>
            </h1>
            <p className="text-sm sm:text-base text-brand-ivory/80 leading-relaxed max-w-xl">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={primaryUrl}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold transition-colors"
              >
                <span>{primaryLabel}</span>
                <i className="sicon-arrow-left text-sm" />
              </Link>
              <Link
                to="/offers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-brand-ivory text-sm font-semibold transition-colors"
              >
                <span>{t('caffeine.discover_boxes', 'عروض البوكسات')}</span>
              </Link>
            </div>
          </div>

          {showCard && (
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-5 max-w-md ms-auto space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-brand-dark">
                  <img
                    src="/images/guji-bag-dark.jpg"
                    alt={data.featured_badge || 'أثيوبيا قوجي 250g'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-brand-peach">
                      {t('caffeine.featured_roast', 'المحصول الأكثر طلباً')}
                    </p>
                    <h2 className="text-lg font-extrabold text-white mt-0.5">
                      {data.featured_badge || 'أثيوبيا قوجي 250g'}
                    </h2>
                    <p className="text-xs text-brand-ivory/75 mt-1">
                      {data.featured_notes || 'مجففة · فواكه مجففة · توت أحمر · زبيب'}
                    </p>
                  </div>
                  <span className="text-lg font-black text-brand-orange whitespace-nowrap">
                    {data.featured_price || '60 ر.س'}
                  </span>
                </div>
                <Link
                  to={primaryUrl}
                  className="block w-full text-center py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-bold transition-colors"
                >
                  {t('caffeine.order_now', 'اطلب المحصول الآن')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
