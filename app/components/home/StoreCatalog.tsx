import { useQuery } from '@tanstack/react-query';
import { FixedProductsSkeleton } from '@salla.sa/twilight-components-react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { ProductCard } from '@salla.sa/twilight-theme-engine/product';
import { product } from '@salla.sa/twilight-theme-engine/api/product';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

export interface StoreCatalogProps {
  data?: {
    title?: string;
    limit?: number | string;
    [key: string]: unknown;
  };
}

export function StoreCatalog({ data = {} }: StoreCatalogProps) {
  const { t } = useTranslation();
  const limit = Math.min(24, Math.max(4, Number(data.limit) || 12));

  const { data: result, isLoading } = useQuery(
    product.queries.list({
      source: 'latest',
      perPage: limit,
    })
  );

  const items = result?.items ?? [];

  return (
    <section className="container py-12 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-brand-orange">
            {t('caffeine.catalog_kicker', 'أحدث المحاصيل المحمّصة')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black">
            {data.title || t('caffeine.catalog_title', 'محاصيلنا المختصة وأدوات الباريستا')}
          </h2>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-orange hover:text-brand-orange-dark"
        >
          <span>{t('blocks.home.display_all', 'عرض الكل')}</span>
          <i className="sicon-arrow-left text-xs" />
        </Link>
      </div>

      {isLoading ? (
        <FixedProductsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.slice(0, limit).map((item) => (
            <ProductCard key={item.id} product={item} layout="vertical" />
          ))}
        </div>
      )}
    </section>
  );
}
