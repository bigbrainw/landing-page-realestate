export function VirtualTour() {
  return (
    <section
      id="virtual-tour"
      className="border-b border-stone-200/80 bg-stone-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="virtual-tour-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2
            id="virtual-tour-heading"
            className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          >
            虛擬導覽：像在地圖裡逛，場景換成您的房子
          </h2>
          <ul className="mt-8 space-y-4 text-stone-600">
            <li className="flex gap-3">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
                aria-hidden
              />
              <span className="leading-relaxed">
                從客廳「走到」臥室，空間相對位置一眼掌握。
              </span>
            </li>
            <li className="flex gap-3">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
                aria-hidden
              />
              <span className="leading-relaxed">
                視角可拖曳環看，買方在家就能感受尺度與採光。
              </span>
            </li>
            <li className="flex gap-3">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
                aria-hidden
              />
              <span className="leading-relaxed">
                降低無效看屋，讓認真的買方更快進入下一步。
              </span>
            </li>
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div
            className="relative w-full max-w-sm rounded-[2rem] border-4 border-stone-800 bg-stone-900 p-3 shadow-xl"
            role="img"
            aria-label="手機畫面示意：室內導覽與平面動線"
          >
            <div className="overflow-hidden rounded-2xl bg-stone-100">
              <div className="aspect-[9/16] p-4 sm:p-5">
                <p className="text-center text-xs font-medium text-stone-500">
                  示意畫面
                </p>
                <div className="mt-4 flex justify-center">
                  <svg
                    viewBox="0 0 200 200"
                    className="h-44 w-44 text-teal-800 sm:h-52 sm:w-52"
                    aria-hidden
                  >
                    <rect
                      x="20"
                      y="20"
                      width="160"
                      height="160"
                      rx="8"
                      fill="currentColor"
                      className="text-teal-100"
                    />
                    <path
                      d="M40 100 L100 40 L160 100 L100 160 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-teal-700"
                    />
                    <line
                      x1="100"
                      y1="40"
                      x2="100"
                      y2="160"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="text-teal-600/70"
                    />
                    <circle cx="100" cy="100" r="6" fill="currentColor" className="text-teal-700" />
                    <circle cx="70" cy="70" r="4" fill="currentColor" className="text-teal-500" />
                    <circle cx="130" cy="70" r="4" fill="currentColor" className="text-stone-300" />
                    <circle cx="100" cy="130" r="4" fill="currentColor" className="text-stone-300" />
                    <path
                      d="M 70 70 Q 85 85 100 100"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-teal-800"
                    />
                  </svg>
                </div>
                <p className="mt-2 text-center text-xs text-stone-500">
                  換點導覽 · 環景預覽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
