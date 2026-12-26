import Link from "next/link";

const LINK = "font-medium text-accent hover:underline";

/** Zgoda na regulamin przed płatnością, ta sama w koszyku i przy zakupie CRM. */
export default function ZgodaRegulamin({
  id,
  zaznaczona,
  onZmiana,
  className = "mt-4",
}: {
  id?: string;
  zaznaczona: boolean;
  onZmiana: (v: boolean) => void;
  className?: string;
}) {
  return (
    <label className={`${className} flex items-start gap-2 text-left text-sm text-gray-700 dark:text-gray-300`}>
      <input
        id={id}
        type="checkbox"
        required
        checked={zaznaczona}
        onChange={(e) => onZmiana(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--accent-solid))]"
      />
      <span>
        Akceptuję{" "}
        <Link href="/regulamin" target="_blank" className={LINK}>
          regulamin
        </Link>{" "}
        i{" "}
        <Link href="/polityka-prywatnosci" target="_blank" className={LINK}>
          politykę prywatności
        </Link>
      </span>
    </label>
  );
}
