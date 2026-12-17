import { contactFor } from "@/data/site";

export default function SalesContact({
  lang,
  className = "",
}: {
  lang: string;
  className?: string;
}) {
  const contact = contactFor(lang);
  const sales = contact.advertisingSales;
  if (!sales) return null;

  return (
    <a
      href={`tel:${sales.phoneRaw}`}
      data-contact="advertising-sales"
      className={`flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-leaf ${className}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-leaf" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.7.1.3 0 .7-.2 1l-2.2 2.1Z" />
        </svg>
      </span>
      <span>
        <span className="block font-bold text-forest">{contact.contactLabel || `${sales.department}：${sales.name}`}</span>
        <span className="mt-1 block text-lg font-extrabold text-leaf">{sales.phone}</span>
      </span>
    </a>
  );
}
