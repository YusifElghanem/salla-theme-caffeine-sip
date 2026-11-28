import { createRouter } from '@salla.sa/twilight-theme-engine/tanstack';
import {
  registerHomeComponents,
  DefaultHomeComponents,
} from '@salla.sa/twilight-theme-engine/routes/home';
import { routeTree } from './routeTree.gen';
import {
  HeroVideo,
  BrandMarquee,
  PromoSliderBanners,
  VideoShowcase,
  StoreCatalog,
  BoxesComparison,
  CustomerReviews,
} from './components/home';

registerHomeComponents({
  ...DefaultHomeComponents,
  'caffeine-hero': HeroVideo,
  'caffeine-marquee': BrandMarquee,
  'caffeine-promo-slider': PromoSliderBanners,
  'caffeine-video-showcase': VideoShowcase,
  'caffeine-store-catalog': StoreCatalog,
  'caffeine-boxes-comparison': BoxesComparison,
  'caffeine-reviews': CustomerReviews,
});

let clientRouter: ReturnType<typeof createRouter> | null = null;

export function getRouter() {
  if (typeof window !== 'undefined' && clientRouter) {
    return clientRouter;
  }
  const router = createRouter(routeTree);
  if (typeof window !== 'undefined') {
    clientRouter = router;
  }
  return router;
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
