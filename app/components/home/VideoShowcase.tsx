import { useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';

export interface VideoShowcaseProps {
  data?: {
    title?: string;
    subtitle?: string;
    [key: string]: unknown;
  };
}

const VIDEOS = [
  {
    id: 'v1',
    title: 'دقة الاستخلاص بلا عناء',
    desc: 'ميزان النانو الذكي وبخاخ RDT لضبط الإسبريسو الصباحي.',
    poster: '/images/tote-bag.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/3572/3572-720.mp4',
    cta: 'تسوّق أدوات الباريستا',
  },
  {
    id: 'v2',
    title: 'وضوح الإيحاءات في كل صبّة',
    desc: 'فواكه مجففة وتوت أحمر وزبيب في محصول أثيوبيا قوجي.',
    poster: '/images/guji-bag-orange.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/236/236-720.mp4',
    cta: 'تسوّق أثيوبيا قوجي',
  },
  {
    id: 'v3',
    title: 'توازن ساحر مع الحليب',
    desc: 'البرازيل كندر ويفر 250g لنكهة شوكولاتة غنية مع اللاتيه.',
    poster: '/images/cups-floating.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/41858/41858-720.mp4',
    cta: 'تسوّق محاصيل الإسبريسو',
  },
];

export function VideoShowcase({ data = {} }: VideoShowcaseProps) {
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEOS)[number] | null>(null);

  return (
    <section className="container py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl sm:text-3xl font-black">
          {data.title || 'عِش طقوس التحضير قبل الطلب'}
        </h2>
        <p className="text-sm opacity-75">
          {data.subtitle || 'شاهد لحظات الاستخلاص وتسوّق المحصول أو الأداة مباشرة.'}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {VIDEOS.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-3xl overflow-hidden bg-brand-dark text-white aspect-[4/5] flex flex-col justify-end p-6"
          >
            <img
              src={item.poster}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/35 to-transparent" />

            <button
              type="button"
              onClick={() => setActiveVideo(item)}
              aria-label={item.title}
              className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-brand-orange/90 hover:bg-brand-orange text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
            >
              <i className="sicon-play text-xl" />
            </button>

            <div className="relative z-10 space-y-2">
              <h3 className="text-lg font-extrabold">{item.title}</h3>
              <p className="text-xs text-white/80 leading-relaxed">{item.desc}</p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-peach hover:text-white pt-1"
              >
                <span>{item.cta}</span>
                <i className="sicon-arrow-left text-xs" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-brand-dark rounded-3xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close"
              className="absolute top-3 end-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center"
            >
              <i className="sicon-cancel" />
            </button>
            <video src={activeVideo.videoUrl} controls autoPlay className="w-full max-h-[75vh]" />
          </div>
        </div>
      )}
    </section>
  );
}
