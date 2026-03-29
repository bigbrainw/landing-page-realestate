import {
  MapPinned,
  Palette,
  Share2,
  Smartphone,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
};

const features: FeatureItem[] = [
  {
    icon: MapPinned,
    title: "室內地圖式虛擬導覽",
    description: "點對點移動、環景瀏覽，動線與隔間一目了然。",
  },
  {
    icon: Palette,
    title: "裝潢風格預覽",
    description: "多種風格一鍵切換，幫助買方想像入住樣貌。",
    badge: "規劃中",
  },
  {
    icon: Share2,
    title: "房源行銷頁與分享",
    description: "連結嵌入、專業呈現，方便在社群與官網曝光。",
  },
  {
    icon: Smartphone,
    title: "行動裝置優先",
    description: "買方在手機上順暢瀏覽，隨時隨地了解物件。",
  },
  {
    icon: UserPlus,
    title: "詢問與名單",
    description: "引導有興趣的買方留下聯絡方式，提升轉換。",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="border-b border-stone-200/80 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          >
            核心功能
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            從空間理解到風格想像，一站完成房源行銷體驗。
          </p>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <article className="flex h-full flex-col rounded-xl border border-stone-200 bg-stone-50/50 p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-700/10 text-teal-800">
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </span>
                    {item.badge ? (
                      <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
