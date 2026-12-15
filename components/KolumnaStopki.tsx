"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/** Kolumna stopki: na telefonie zwinięta w akordeon, od sm w górę zawsze
 *  rozwinięta. Serwer zwraca ją otwartą (bez JS i dla robotów lista jest
 *  pełna), a w telefonie zwija ją dopiero przeglądarka. */
export default function KolumnaStopki({
  nazwa,
  hub,
  children,
}: {
  nazwa: string;
  hub?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (window.matchMedia("(max-width: 639px)").matches && ref.current) {
      ref.current.open = false;
    }
  }, []);
  return (
    <details ref={ref} open className="group border-b border-gray-100 py-3 sm:border-0 sm:py-0 dark:border-gray-800">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-gray-900 select-none sm:pointer-events-none sm:cursor-default dark:text-white [&::-webkit-details-marker]:hidden">
        {hub ? (
          <>
            <span className="sm:hidden">{nazwa}</span>
            <Link
              href={hub}
              prefetch={false}
              className="hidden transition-colors hover:text-accent sm:inline sm:pointer-events-auto"
            >
              {nazwa}
            </Link>
          </>
        ) : (
          <span>{nazwa}</span>
        )}
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className="transition-transform group-open:rotate-180 sm:hidden"
        >
          <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="mt-3 space-y-4">
        {hub && (
          <Link href={hub} prefetch={false} className="block text-sm font-medium text-accent sm:hidden">
            Zobacz wszystko
          </Link>
        )}
        {children}
      </div>
    </details>
  );
}
