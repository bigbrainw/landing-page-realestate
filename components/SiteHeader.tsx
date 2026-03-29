const nav = [
  { href: "#features", label: "產品特色" },
  { href: "#virtual-tour", label: "虛擬導覽" },
  { href: "#style-vision", label: "風格預覽" },
  { href: "#pricing", label: "價格方案" },
  { href: "#waitlist", label: "加入等候名單" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="text-base font-semibold tracking-tight text-teal-800 transition-colors hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          宅閱
        </a>
        <nav
          className="-mx-1 flex max-w-[min(100%,12rem)] flex-1 items-center gap-0.5 overflow-x-auto text-nowrap px-1 text-xs font-medium text-stone-600 sm:max-w-md md:max-w-none md:flex-none md:justify-center md:gap-1 md:text-sm lg:max-w-none"
          aria-label="主要導覽"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-lg px-2 py-2 transition-colors hover:bg-stone-200/60 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-2.5"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#waitlist"
          className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          等候名單
        </a>
      </div>
    </header>
  );
}
