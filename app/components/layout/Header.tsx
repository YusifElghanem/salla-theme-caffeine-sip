import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SallaSearch } from '@salla.sa/twilight-components-react/search';
import { SallaUserMenu } from '@salla.sa/twilight-components-react/user-menu';
import { SallaCartSummary } from '@salla.sa/twilight-components-react/cart-summary';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { menu } from '@salla.sa/twilight-theme-engine/api/menu';
import type { MenuItem } from '@salla.sa/twilight-theme-engine/types';

interface HeaderProps {
  navOpen: boolean;
  onNavOpenChange: (open: boolean) => void;
  isDark: boolean;
}

const openSearch = () => window.salla?.event?.dispatch('search::open');

export function Header({ navOpen, onNavOpenChange, isDark }: HeaderProps) {
  const { store, theme } = useTwilight();
  const { t } = useTranslation();
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const { data: navItems = [] } = useQuery(menu.queries.header());

  const isSticky = theme?.settings?.header_is_sticky !== false;
  const announcementEnabled = theme?.settings?.announcement_enabled !== false;
  const announcementText =
    (theme?.settings?.announcement_text as string | undefined) ||
    t('caffeine.announcement_default', 'خصم فوري على بوكس كلاسيك (99 ر.س) وبوكس اثيوبيات (129 ر.س) · شحن مبرد مجاني فوق 199 ر.س');
  const couponCode =
    (theme?.settings?.coupon_code as string | undefined) || 'SIP10';

  const handleCopyCoupon = () => {
    if (!couponCode || typeof navigator === 'undefined') return;
    navigator.clipboard?.writeText(couponCode).catch(() => {});
    setCopiedCoupon(true);
    window.setTimeout(() => setCopiedCoupon(false), 1800);
  };

  return (
    <>
      {announcementEnabled && (
        <div className="bg-brand-dark text-brand-ivory text-xs py-2 px-4 border-b border-white/10">
          <div className="container flex flex-wrap items-center justify-center gap-3 text-center">
            <span className="font-medium">{announcementText}</span>
            {couponCode && (
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-brand-orange text-white font-mono text-[11px] font-bold hover:bg-brand-orange-dark transition-colors"
              >
                <span>{copiedCoupon ? t('caffeine.copied', 'تم النسخ') : couponCode}</span>
              </button>
            )}
          </div>
        </div>
      )}

      <header
        className={`${isSticky ? 'sticky top-0 z-40' : 'relative z-30'} border-b transition-colors backdrop-blur-md ${
          isDark
            ? 'bg-[#1c120d]/95 border-white/10 text-brand-ivory'
            : 'bg-[#fffff8]/95 border-brand-border text-brand-dark'
        }`}
      >
        <div className="container h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Mobile menu button + Store Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavOpenChange(!navOpen)}
              aria-label={t('blocks.header.main_menu', 'القائمة')}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-current/15"
            >
              <i className={navOpen ? 'sicon-cancel text-lg' : 'sicon-menu text-lg'} />
            </button>

            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src={store?.logo || '/images/logo-mark.svg'}
                alt={store?.name || 'كافيين سيب'}
                className="h-9 md:h-11 w-auto object-contain"
              />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="font-extrabold text-base tracking-tight">
                  {store?.name || 'كافيين سيب'}
                </span>
                <span className="text-[10px] font-script text-brand-orange">Caffeine Sip</span>
              </div>
            </Link>
          </div>

          {/* Primary Desktop Navigation */}
          <nav
            aria-label={t('blocks.header.main_menu', 'القائمة الرئيسية')}
            className="hidden lg:flex items-center gap-6 overflow-x-auto"
          >
            {(navItems as MenuItem[]).slice(0, 7).map((item, idx) => (
              <Link
                key={item.id ?? item.url ?? idx}
                to={item.url || '/'}
                className="text-sm font-semibold whitespace-nowrap hover:text-brand-orange transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Actions: Search, User Account, Cart Summary */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label={t('blocks.header.search', 'بحث')}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-current/15 hover:border-brand-orange hover:text-brand-orange transition-colors"
            >
              <i className="sicon-search text-base" />
            </button>

            <SallaUserMenu avatarOnly showHeader relativeDropdown className="header-action" />

            <SallaCartSummary className="header-action">
              <i slot="icon" className="sicon-shopping-bag text-lg" />
            </SallaCartSummary>
          </div>
        </div>

        {/* Mobile Drawer */}
        {navOpen && (
          <div
            className={`lg:hidden border-t px-4 py-4 space-y-2 ${
              isDark ? 'bg-[#1c120d] border-white/10' : 'bg-white border-brand-border'
            }`}
          >
            {(navItems as MenuItem[]).map((item, idx) => (
              <Link
                key={item.id ?? item.url ?? idx}
                to={item.url || '/'}
                onClick={() => onNavOpenChange(false)}
                className="block py-2 px-3 rounded-xl text-sm font-semibold hover:bg-brand-orange/10 hover:text-brand-orange transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>
        )}
      </header>

      <SallaSearch suppressHydrationWarning />
    </>
  );
}
