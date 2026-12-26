"use client";

import { useState } from "react";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz } from "@/lib/zdarzenie";

const POLE =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400";

/** Formularz strony angielskiej: e-mail obowiązkowy, potwierdzenie po angielsku. */
export default function FormularzEn({ id }: { id: string }) {
  const [stan, setStan] = useState<"" | "wysylka" | "ok">("");
  const [blad, setBlad] = useState("");

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const w = (n: string) =>
      (
        f.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement
      ).value.trim();
    const email = w("email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const pole = f.elements.namedItem("email") as HTMLInputElement;
      pole.setAttribute("aria-invalid", "true");
      pole.focus();
      setBlad("Please enter a valid email address.");
      return;
    }
    const utm = readUtm();
    const website = w("website");
    setStan("wysylka");
    setBlad("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imie: "",
          email,
          company: "",
          problemType: "Strona EN: automatyzacja n8n",
          problemScale: "nie-wiemy",
          message: w("message"),
          contactPref: "email",
          phone: "",
          website,
          krotki: true,
          jezyk: "en",
          ...utm,
          utm_source: "strona EN",
          utm_content: utm.utm_source || utm.referrer,
        }),
      });
      if (!res.ok) throw new Error();
      if (!website) zglosFormularz("strona_en");
      setStan("ok");
    } catch {
      setStan("");
      setBlad("Something went wrong. Please email us at pawel@fluxlab.pl.");
    }
  }

  if (stan === "ok")
    return (
      <div
        role="status"
        className="mx-auto mt-8 max-w-xl rounded-2xl border border-accent/40 bg-accent/5 p-6 text-center dark:bg-accent/10"
      >
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          Thank you, we have your request.
        </p>
        <p className="mt-2 text-gray-700 dark:text-gray-300">
          We will reply by email with scope, price and timeline.
        </p>
      </div>
    );

  return (
    <form
      id={id}
      data-kontaktowy=""
      noValidate
      onSubmit={wyslij}
      onInput={(e) => {
        (e.target as HTMLElement).removeAttribute("aria-invalid");
        setBlad("");
      }}
      className="relative mx-auto mt-8 max-w-xl overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-xl shadow-accent/10 dark:border-gray-700 dark:bg-gray-800"
    >
      <p className="font-semibold text-gray-900 dark:text-white">
        Get a free quote by email
      </p>
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        readOnly
        onFocus={(e) => (e.currentTarget.readOnly = false)}
        defaultValue=""
        className="absolute -left-[9999px] h-px w-px"
      />
      <label
        htmlFor={`${id}-email`}
        className="mt-3 block text-sm text-gray-700 dark:text-gray-300"
      >
        Work email (required)
      </label>
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        autoComplete="email"
        data-bez-zgody=""
        required
        placeholder="jane@company.com"
        className={`${POLE} mt-1`}
      />
      <label
        htmlFor={`${id}-message`}
        className="mt-3 block text-sm text-gray-700 dark:text-gray-300"
      >
        What should be automated? (optional)
      </label>
      <textarea
        id={`${id}-message`}
        name="message"
        rows={3}
        maxLength={2000}
        placeholder="Systems to connect, volume, what you do by hand today"
        className={`${POLE} mt-1`}
      />
      {blad && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}
      <button
        type="submit"
        disabled={stan === "wysylka"}
        className="btn-primary btn-lg mt-3 w-full disabled:opacity-60"
      >
        {stan === "wysylka" ? "Sending..." : "Send request"}
      </button>
      <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
        We use your email only to answer this request. Data controller: Paweł
        Iwanek (FluxLab), Lublin, Poland.{" "}
        <a href="/polityka-prywatnosci" hrefLang="pl" className="underline">
          Privacy policy (in Polish)
        </a>
      </p>
    </form>
  );
}
