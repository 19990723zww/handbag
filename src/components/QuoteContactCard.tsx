import { contactFor } from "@/data/site";
import type { Dictionary } from "@/dictionaries";
import ChatButton from "@/components/ChatButton";

type QuoteContactCardProps = {
  lang: string;
  labels: Dictionary["quote"];
  callLabel: string;
};

// 不展示价格的语言（中文）用它替代 QuickQuote：直接引导电话/微信询价
export default function QuoteContactCard({ lang, labels, callLabel }: QuoteContactCardProps) {
  const c = contactFor(lang);
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-lg shadow-forest/5 sm:p-6">
      <p className="text-sm font-bold uppercase tracking-wider text-leaf">{labels.title}</p>
      <p className="mt-4 text-3xl font-extrabold tracking-tight text-forest">{c.phone}</p>
      <p className="mt-1 text-sm text-soft">
        {c.contactLabel || c.contactPerson} · {c.workingHours}
      </p>

      <ChatButton
        lang={lang}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-base font-bold"
      >
        {labels.cta}
      </ChatButton>
      <a
        href={`tel:${c.phoneRaw}`}
        className="mt-3 flex w-full items-center justify-center rounded-full border-2 border-leaf py-3 text-base font-bold text-leaf transition-colors hover:bg-leaf hover:text-white"
      >
        {callLabel}
      </a>
      <p className="mt-3 text-center text-xs text-soft">{labels.note}</p>
    </div>
  );
}
