export function ProblemStrip() {
  return (
    <section
      className="border-b border-stone-200/80 bg-stone-100/80 px-4 py-10 sm:px-6 lg:px-8"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-6xl text-center">
        <h2 id="problem-heading" className="sr-only">
          我們解決的問題
        </h2>
        <p className="text-base leading-relaxed text-stone-700 sm:text-lg">
          買方難從平面圖想像實際動線，實地看屋時間成本高。
          <span className="hidden sm:inline"> </span>
          <span className="block sm:inline">
            用線上沉浸式導覽與清楚行銷頁，先建立信任，再邀約看屋。
          </span>
        </p>
      </div>
    </section>
  );
}
