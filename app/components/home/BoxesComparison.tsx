import { Link } from '@salla.sa/twilight-theme-engine/common';

export interface BoxesComparisonProps {
  data?: {
    title?: string;
    ethiopia_url?: string;
    classic_url?: string;
    [key: string]: unknown;
  };
}

export function BoxesComparison({ data = {} }: BoxesComparisonProps) {
  return (
    <section className="container py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs font-bold text-brand-orange">عروض التوفير الحصرية</p>
        <h2 className="text-2xl sm:text-3xl font-black">
          {data.title || 'اختر البوكس الأنسب لذائقتك'}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Ethiopian Discovery Box */}
        <div className="rounded-3xl bg-brand-dark text-brand-ivory p-7 sm:p-9 border border-white/10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-brand-peach">خصم 30% · وفر 56 ر.س</span>
              <span className="text-2xl font-black text-brand-orange">129 ر.س</span>
            </div>
            <h3 className="text-2xl font-black">بوكس اثيوبيات الفاخر</h3>
            <p className="text-sm text-brand-ivory/75 leading-relaxed">
              مثالي لعشاق الفلتر (V60) والإيحاءات الفاكهية والزهرية الواضحة — 3 محاصيل إثيوبية مختارة
              في تغليف هدايا فاخر.
            </p>
            <ul className="space-y-2 text-xs text-brand-ivory/85 pt-2">
              <li>✓ أثيوبيا قوجي 250g (مجففة — توت وفواكه مجففة)</li>
              <li>✓ أثيوبيا همبيلا 250g (مجففة — خوخ وزهور)</li>
              <li>✓ أثيوبيا سيدامو 250g (مجففة — حلاوة طبيعية)</li>
            </ul>
          </div>
          <Link
            to={data.ethiopia_url || '/products'}
            className="block w-full text-center py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold transition-colors"
          >
            اطلب بوكس اثيوبيات الآن
          </Link>
        </div>

        {/* Classic Roast Box */}
        <div className="rounded-3xl bg-brand-cream text-brand-dark p-7 sm:p-9 border border-brand-border flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-brand-terracotta">خصم 34% · وفر 52 ر.س</span>
              <span className="text-2xl font-black text-brand-orange">99 ر.س</span>
            </div>
            <h3 className="text-2xl font-black">بوكس كلاسيك اليومي</h3>
            <p className="text-sm text-brand-charcoal leading-relaxed">
              مصمم لعشاق الإسبريسو ومشروبات الحليب (لاتيه، فلات وايت، كورتادو) بقوام غني وإيحاءات
              الشوكولاتة والكراميل.
            </p>
            <ul className="space-y-2 text-xs text-brand-charcoal pt-2">
              <li>✓ البرازيل كندر ويفر 250g (شوكولاتة وبندق)</li>
              <li>✓ كولومبيا كلاسيك 250g (كراميل ومكسرات)</li>
              <li>✓ توليفة الإسبريسو المتوازنة 250g</li>
            </ul>
          </div>
          <Link
            to={data.classic_url || '/products'}
            className="block w-full text-center py-3.5 rounded-xl bg-brand-dark hover:bg-black text-white text-sm font-bold transition-colors"
          >
            اطلب بوكس كلاسيك الآن
          </Link>
        </div>
      </div>
    </section>
  );
}
