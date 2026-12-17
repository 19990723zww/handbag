import Image from "next/image";
import Link from "next/link";
import { getBuyingGuide, quoteLink } from "@/data/buying-guide";

export function BuyerHero({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <figure className="rise-in-1 relative isolate mx-auto w-full max-w-lg pb-6 pl-5">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#e9e1d5]">
        <Image src="/showcase/showcase-07.jpg" alt={t.heroAlt} fill sizes="(max-width: 1024px) 90vw, 500px" preload className="object-cover object-[center_58%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <figcaption className="absolute right-6 bottom-20 left-6 max-w-xs text-xl font-semibold leading-relaxed text-white">{t.heroCaption}</figcaption>
      </div>
      <div className="absolute bottom-0 left-0 grid w-[94%] grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white px-2 py-4 shadow-lg shadow-forest/5">
        {t.heroFacts.map(([value, label]) => (
          <div key={value} className="px-2 text-center">
            <p className="text-xl font-extrabold text-forest sm:text-2xl">{value}</p>
            <p className="mt-1 text-[10px] leading-relaxed text-soft sm:text-xs">{label}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function BuyerNavigation({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <nav aria-label={t.applicationsTitle} className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-7 gap-y-2 px-4 py-4 sm:justify-between">
        {["applications", "materials", "samples", "buying-faq"].map((id, i) => (
          <a key={id} href={`#${id}`} className="inline-flex items-center gap-3 py-1 text-xs font-semibold text-forest hover:text-leaf sm:text-sm">
            <span className="text-[10px] text-soft" aria-hidden="true">0{i + 1}</span>{t.navigation[i]}<span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

export function UseCases({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <section id="applications" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-14 lg:pt-20">
      <h2 className="text-3xl font-extrabold tracking-tight text-forest">{t.applicationsTitle}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-soft">{t.applicationsSub}</p>
      <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {t.applications.map((item, i) => (
          <article key={item.title} className="flex flex-col">
            <Link href={`/${lang}/san-pham#${item.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-mint" aria-label={`${item.title} — ${t.viewBag}`}>
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2 py-1 text-xs font-bold text-forest" aria-hidden="true">0{i + 1}</span>
            </Link>
            <h3 className="mt-4 text-lg font-bold text-forest">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-soft">{item.desc}</p>
            <Link href={quoteLink(lang, { product: item.slug, use: item.title })} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:underline">{t.quoteBag}<span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MaterialGuide({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <section id="materials" className="scroll-mt-24 bg-mint">
      <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-forest">{t.materialsTitle}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-soft">{t.materialsSub}</p>
        <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <caption className="sr-only">{t.materialsTitle}</caption>
            <thead className="bg-forest text-white"><tr>{t.materialHeaders.map((heading) => <th key={heading} scope="col" className="px-5 py-4 font-semibold">{heading}</th>)}</tr></thead>
            <tbody>{t.materialRows.map((row) => <tr key={row[0]} className="border-t border-line">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="w-1/4 px-5 py-5 font-bold text-forest">{cell}</th> : <td key={i} className="px-5 py-5 leading-relaxed text-soft">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-soft">{t.materialNote}</p>
      </div>
    </section>
  );
}

export function SampleGallery({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <section id="samples" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><h2 className="text-3xl font-extrabold tracking-tight text-forest">{t.sampleTitle}</h2><p className="mt-3 max-w-2xl leading-relaxed text-soft">{t.sampleSub}</p></div>
        <Link href={quoteLink(lang, { sample: true })} className="shrink-0 rounded-full border border-leaf px-5 py-2.5 text-sm font-semibold text-leaf transition-colors hover:bg-leaf hover:text-white">{t.sampleButton} ↗</Link>
      </div>
      <div className="mt-8 grid gap-7 sm:grid-cols-3">
        {t.samples.map(([src, title, desc]) => (
          <figure key={src}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-mint"><Image src={src} alt={title} fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover" /></div>
            <figcaption><h3 className="mt-4 font-bold text-forest">{title}</h3><p className="mt-2 text-sm leading-relaxed text-soft">{desc}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function BuyerFaq({ lang }: { lang: string }) {
  const t = getBuyingGuide(lang);
  return (
    <section id="buying-faq" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-4 py-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-20">
      <div><h2 className="text-3xl font-extrabold tracking-tight text-forest">{t.faqTitle}</h2><p className="mt-3 leading-relaxed text-soft">{t.faqSub}</p></div>
      <div className="border-t border-line">
        {t.faqs.map(([question, answer]) => <details key={question} className="group border-b border-line"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold text-forest [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="shrink-0 text-xl font-normal text-leaf transition-transform group-open:rotate-45">+</span></summary><p className="pb-5 pr-6 text-sm leading-7 text-soft">{answer}</p></details>)}
      </div>
    </section>
  );
}
