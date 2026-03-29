export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-stone-200/80 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-teal-800">
          台灣房產行銷新方式
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl">
          屋內也能像地圖一樣逛
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
          室內街景式虛擬導覽，讓買方在出門前先搞懂動線與格局；搭配專業房源呈現，提升信任與詢問意願。
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#waitlist"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-teal-700 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            加入等候名單
          </a>
          <a
            href="#pricing"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-stone-300 bg-white px-6 text-base font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            查看價格區間
          </a>
        </div>
      </div>
    </section>
  );
}
