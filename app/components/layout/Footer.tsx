import { SallaContacts } from '@salla.sa/twilight-components-react/contacts';
import { SallaSocial } from '@salla.sa/twilight-components-react/social';
import { SallaMenu } from '@salla.sa/twilight-components-react/menu';
import { SallaTrustBadges } from '@salla.sa/twilight-components-react/trust-badges';
import { SallaPayments } from '@salla.sa/twilight-components-react/payments';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { MadeWithSalla } from '@salla.sa/twilight-theme-engine/layout';

export function Footer() {
  const { store } = useTwilight();
  const { t } = useTranslation();

  return (
    <footer className="store-footer relative bg-brand-dark text-brand-ivory border-t border-white/10 mt-16 overflow-hidden">
      <div className="caffeine-pattern-bg absolute inset-0 opacity-[0.06] pointer-events-none" />

      <div className="container relative z-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={store?.logo || '/images/logo-full.svg'}
                alt={store?.name || 'كافيين سيب'}
                className="h-11 w-auto object-contain"
              />
            </Link>
            {store?.description ? (
              <div
                className="text-sm text-brand-ivory/75 leading-relaxed max-w-md"
                dangerouslySetInnerHTML={{ __html: store.description }}
              />
            ) : (
              <p className="text-sm text-brand-ivory/75 leading-relaxed max-w-md">
                {t(
                  'caffeine.footer_about',
                  'محمصة كافيين سيب للقهوة المختصة — محاصيل منتقاة بعناية وتحميص طازج يومياً مع أدوات الباريستا.'
                )}
              </p>
            )}
            <div className="pt-2">
              <SallaSocial />
            </div>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-brand-peach">
              {t('blocks.footer.important_links', 'روابط مهمة')}
            </h3>
            <SallaMenu source="footer" suppressHydrationWarning />
          </div>

          {/* Contacts & Trust */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold text-brand-peach">
              {t('caffeine.footer_contact', 'تواصل معنا')}
            </h3>
            <SallaContacts />
            <div className="pt-2">
              <SallaTrustBadges dark />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-ivory/65">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              © {new Date().getFullYear()} {store?.name || 'كافيين سيب'}
            </span>
            <MadeWithSalla className="ms-2" />
          </div>
          <SallaPayments />
        </div>
      </div>
    </footer>
  );
}
