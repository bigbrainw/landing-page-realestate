"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const styles = [
  {
    id: "modern",
    label: "現代",
    mainClass:
      "bg-gradient-to-br from-stone-200 via-stone-100 to-teal-100",
    thumbClass: "bg-gradient-to-br from-stone-300 to-teal-200",
  },
  {
    id: "empty",
    label: "無家具",
    mainClass: "bg-gradient-to-br from-stone-100 via-white to-stone-200",
    thumbClass: "bg-gradient-to-br from-stone-200 to-stone-50",
  },
  {
    id: "scandi",
    label: "北歐",
    mainClass: "bg-gradient-to-br from-amber-50 via-stone-100 to-sky-100",
    thumbClass: "bg-gradient-to-br from-amber-100 to-sky-100",
  },
  {
    id: "industrial",
    label: "工業風",
    mainClass: "bg-gradient-to-br from-zinc-300 via-stone-400 to-zinc-600",
    thumbClass: "bg-gradient-to-br from-zinc-500 to-stone-600",
  },
  {
    id: "midcentury",
    label: "中世紀現代",
    mainClass: "bg-gradient-to-br from-orange-100 via-teal-100 to-amber-200",
    thumbClass: "bg-gradient-to-br from-orange-200 to-teal-300",
  },
  {
    id: "luxury",
    label: "奢華",
    mainClass: "bg-gradient-to-br from-amber-200 via-yellow-100 to-stone-300",
    thumbClass: "bg-gradient-to-br from-yellow-200 to-amber-400",
  },
] as const;

export function StyleVision() {
  const [activeId, setActiveId] = useState<(typeof styles)[number]["id"]>(
    styles[0].id,
  );
  const active = styles.find((s) => s.id === activeId) ?? styles[0];
  const activeIndex = styles.findIndex((s) => s.id === activeId);

  function go(delta: number) {
    const next = (activeIndex + delta + styles.length) % styles.length;
    setActiveId(styles[next].id);
  }

  return (
    <section
      id="style-vision"
      className="border-b border-stone-200/80 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="style-vision-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-800">
            規劃中 · 概念示意
          </p>
          <h2
            id="style-vision-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          >
            空間風格預覽
          </h2>
          <ul className="mt-4 space-y-2 text-stone-600">
            <li className="leading-relaxed">
              同一視角切換不同裝潢風格，降低「看不出入住感」的門檻。
            </li>
            <li className="leading-relaxed">
              買方更快建立情感連結，仲介與建商則多一種話術與展示素材。
            </li>
          </ul>
        </div>

        <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 sm:px-5">
            <h3 className="text-sm font-semibold text-stone-900 sm:text-base">
              <span aria-hidden>✨ </span>
              空間風格預覽（規劃中）
            </h3>
          </div>

          <div className="flex flex-col lg:flex-row">
            <div className="relative flex-1 border-b border-stone-200 lg:border-b-0 lg:border-r">
              <div
                className={`relative aspect-[4/3] w-full transition-[background] duration-300 sm:aspect-video ${active.mainClass}`}
                role="img"
                aria-label={`目前選擇：${active.label} 風格示意`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="rounded-lg bg-white/80 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm backdrop-blur-sm">
                    {active.label} · 示意
                  </span>
                </div>
                <button
                  type="button"
                  className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  aria-label="上一種風格示意"
                  onClick={() => go(-1)}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  aria-label="下一種風格示意"
                  onClick={() => go(1)}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div
                className="flex justify-center gap-1.5 py-3"
                aria-hidden
              >
                {styles.map((s, i) => (
                  <span
                    key={s.id}
                    role="presentation"
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === activeIndex ? "bg-teal-700" : "bg-stone-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            <aside
              className="w-full shrink-0 lg:w-[min(100%,280px)] xl:w-[300px]"
              aria-labelledby="choose-style-label"
            >
              <p
                id="choose-style-label"
                className="border-b border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-900"
              >
                選擇風格
              </p>
              <div className="max-h-[min(60vh,420px)] overflow-y-auto p-3">
                <div className="grid grid-cols-2 gap-2">
                  {styles.map((s) => {
                    const selected = s.id === activeId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveId(s.id)}
                        className={`rounded-lg border-2 p-1.5 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                          selected
                            ? "border-teal-700 ring-2 ring-teal-700/20"
                            : "border-transparent hover:border-stone-300"
                        }`}
                      >
                        <div
                          className={`aspect-[4/3] w-full rounded-md ${s.thumbClass}`}
                          aria-hidden
                        />
                        <span className="mt-1.5 block truncate text-center text-xs font-medium text-stone-800">
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-stone-500">
          實際功能與風格庫以上線版本為準；畫面為介面概念示意，非真實房源照片。
        </p>
      </div>
    </section>
  );
}
