export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-stone-900">宅閱</p>
          <p className="mt-1 text-sm text-stone-600">
            台灣房產沉浸式導覽與行銷工具（等候名單招募中）
          </p>
          <p className="mt-3 text-sm text-stone-600">
            聯絡：
            <a
              href="mailto:hello@example.com"
              className="text-teal-800 underline underline-offset-2 hover:text-teal-700"
            >
              hello@example.com
            </a>
            <span className="text-stone-500">（請替換為實際信箱）</span>
          </p>
        </div>
        <p id="privacy" className="max-w-md text-xs leading-relaxed text-stone-500">
          <strong className="font-medium text-stone-700">隱私說明：</strong>
          我們僅將您於等候名單表單提供的聯絡資料用於產品通知、早鳥方案與必要之客服聯繫，不會出售予第三方。您可隨時回信要求停止使用或刪除資料。
        </p>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-stone-500">
        © {new Date().getFullYear()} 宅閱. 保留所有權利。
      </p>
    </footer>
  );
}
