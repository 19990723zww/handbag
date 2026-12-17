import type { Metadata } from "next";
import Link from "next/link";
import FactoryGallery from "@/components/FactoryGallery";
import ChatButton from "@/components/ChatButton";
import SalesContact from "@/components/SalesContact";
import { contactFor } from "@/data/site";
import { getDictionary, langAlternates, tpl } from "@/dictionaries";

type LangParams = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.meta.about.title,
    description: dict.meta.about.desc,
    alternates: langAlternates("/gioi-thieu"),
  };
}

export default async function AboutPage({ params }: { params: LangParams }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.aboutPage;

  return (
    <>
      <section className="bg-mint">
        <div className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
          <p className="text-sm font-bold uppercase tracking-wider text-leaf">
            {tpl(t.eyebrow, { name: contactFor(lang).brand })}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            {t.heading}
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-soft">
            {tpl(t.sub, { name: contactFor(lang).brand })}
          </p>
          <SalesContact lang={lang} className="mt-6 max-w-md" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-line bg-white p-5 text-center">
              <p className="text-3xl font-extrabold text-leaf">{value}</p>
              <p className="mt-1 text-sm text-soft">{label}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-forest">{t.capHeading}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {t.capabilities.map((c) => (
            <div key={c.title} className="rounded-2xl bg-mint p-6">
              <h3 className="text-lg font-bold text-forest">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{c.desc}</p>
            </div>
          ))}
        </div>

        <h2
          id="factory"
          className="mt-14 text-2xl font-extrabold tracking-tight text-forest"
        >
          {dict.home.factoryHeading}
        </h2>
        <p className="mt-2 text-soft">{dict.home.factorySub}</p>
        <div className="mt-6">
          <FactoryGallery captions={dict.home.factoryShots} />
        </div>

        <div className="mt-14 rounded-2xl border border-line p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-forest">{t.whyHeading}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">{t.whyBody}</p>
          <p className="mt-3 text-sm font-semibold text-forest">
            {t.visit1}
            <span className="text-leaf">{contactFor(lang).address}</span>
            {tpl(t.visit2, { hours: contactFor(lang).workingHours })}
          </p>
        </div>
      </section>

      <section className="bg-forest">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center text-white lg:py-14">
          <h2 className="text-2xl font-extrabold tracking-tight">{t.ctaHeading}</h2>
          <p className="mt-2 text-sm text-mint-deep">{t.ctaSub}</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <ChatButton
              lang={lang}
              className="flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-bold"
            >
              {t.ctaZalo}
            </ChatButton>
            <Link
              href={`/${lang}/san-pham`}
              className="flex items-center justify-center rounded-full border-2 border-white px-8 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-forest"
            >
              {t.ctaPrices}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
