"use client";

import { useCallback, useRef, useState } from "react";
import { googleForm } from "@/siteConfig";

const formResponseUrl = (() => {
  const m = googleForm.url.match(/\/forms\/d\/e\/([^/]+)\//);
  return m
    ? `https://docs.google.com/forms/d/e/${m[1]}/formResponse`
    : "";
})();

export function WaitlistForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const pendingIframeSubmit = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const clearSubmitTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  function handleIframeLoad() {
    if (!pendingIframeSubmit.current) return;
    pendingIframeSubmit.current = false;
    clearSubmitTimeout();
    setStatus("success");
    setMessage("已送出！感謝您加入等候名單。");
    formRef.current?.reset();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!formResponseUrl) {
      setStatus("error");
      setMessage("Google 表單網址設定有誤，請檢查 siteConfig。");
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    const nameVal = String(fd.get(googleForm.fields.name) ?? "").trim();
    if (!nameVal) {
      setStatus("error");
      setMessage("請輸入全名。");
      return;
    }

    const emailVal = String(fd.get(googleForm.fields.email) ?? "").trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setStatus("error");
      setMessage("請輸入有效的電子郵件。");
      return;
    }

    setStatus("submitting");
    pendingIframeSubmit.current = true;
    clearSubmitTimeout();
    timeoutRef.current = setTimeout(() => {
      if (!pendingIframeSubmit.current) return;
      pendingIframeSubmit.current = false;
      setStatus("success");
      setMessage(
        "表單應已送出。若未收到確認，請檢查網路或至 Google 試算表／表單回覆確認。",
      );
      form.reset();
    }, 5000);

    form.submit();
  }

  return (
    <section
      id="waitlist"
      className="relative bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      aria-labelledby="waitlist-heading"
    >
      <iframe
        title="Google 表單送出"
        name="google-form-waitlist-iframe"
        className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0"
        src="about:blank"
        onLoad={handleIframeLoad}
      />

      <div className="mx-auto max-w-xl">
        <h2
          id="waitlist-heading"
          className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
        >
          加入等候名單
        </h2>
        <p className="mt-4 text-center text-stone-600">
          留下聯絡方式，產品更新與早鳥方案優先通知您。
        </p>

        <form
          ref={formRef}
          action={formResponseUrl}
          method="POST"
          target="google-form-waitlist-iframe"
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
          noValidate
        >
          <div>
            <label
              htmlFor="waitlist-name"
              className="block text-sm font-medium text-stone-800"
            >
              全名 <span className="text-red-600">*</span>
            </label>
            <input
              id="waitlist-name"
              name={googleForm.fields.name}
              type="text"
              autoComplete="name"
              required
              className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-stone-900 shadow-sm transition-colors placeholder:text-stone-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              placeholder="請輸入您的全名"
            />
          </div>

          <div>
            <label
              htmlFor="waitlist-email"
              className="block text-sm font-medium text-stone-800"
            >
              電子郵件 <span className="text-red-600">*</span>
            </label>
            <input
              id="waitlist-email"
              name={googleForm.fields.email}
              type="email"
              autoComplete="email"
              required
              className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-stone-900 shadow-sm transition-colors placeholder:text-stone-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              placeholder="you@example.com"
            />
          </div>

          {status !== "idle" ? (
            <p
              role={status === "success" ? "status" : "alert"}
              className={`rounded-lg px-4 py-3 text-sm ${
                status === "success"
                  ? "bg-teal-50 text-teal-900"
                  : "bg-red-50 text-red-800"
              }`}
            >
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-teal-700 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? "送出中…" : "送出"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-stone-500">
          送出即表示您同意我們依{" "}
          <a
            href="#privacy"
            className="text-teal-800 underline underline-offset-2 hover:text-teal-700"
          >
            隱私說明
          </a>{" "}
          使用您的電子郵件聯繫產品相關資訊。
        </p>
      </div>
    </section>
  );
}
