const tiers = [
  {
    name: "入門",
    range: "NT$2,000 – 4,000",
    period: "月",
    blurb: "適合單一物件或小型團隊試用。",
    bullets: ["室內導覽基本方案", "行銷頁 1 組", "Email 支援"],
    highlighted: false,
  },
  {
    name: "專業",
    range: "NT$5,000 – 12,000",
    period: "月",
    blurb: "適合活躍仲介與多物件上架。",
    bullets: ["較多導覽點位", "品牌樣式微調", "優先客服"],
    highlighted: true,
  },
  {
    name: "企業",
    range: "另議",
    period: "",
    blurb: "建商、大型品牌客製整合。",
    bullets: ["API／嵌入協作", "專屬導入顧問", "SLA 可談"],
    highlighted: false,
  },
] as const;

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-b border-stone-200/80 bg-stone-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          >
            價格區間
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            以下為參考區間，實際方案與計費方式以上線公告為準。
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col rounded-xl border p-6 shadow-sm ${
                tier.highlighted
                  ? "border-teal-700 bg-white ring-2 ring-teal-700/20"
                  : "border-stone-200 bg-white"
              }`}
            >
              <h3 className="text-lg font-semibold text-stone-900">
                {tier.name}
              </h3>
              <p className="mt-4">
                <span className="text-3xl font-bold tracking-tight text-stone-900">
                  {tier.range}
                </span>
                {tier.period ? (
                  <span className="text-stone-600"> / {tier.period}</span>
                ) : null}
              </p>
              <p className="mt-2 text-sm text-stone-600">{tier.blurb}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-stone-700">
                {tier.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-teal-700" aria-hidden>
                      ✓
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`mt-8 inline-flex h-11 items-center justify-center rounded-lg text-center text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                  tier.highlighted
                    ? "bg-teal-700 text-white hover:bg-teal-600"
                    : "border border-stone-300 bg-white text-stone-900 hover:bg-stone-50"
                }`}
              >
                加入等候名單取得早鳥方案
              </a>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-stone-500">
          實際方案以正式上線為準；訂閱週期與幣別可能依合約調整。
        </p>
      </div>
    </section>
  );
}
