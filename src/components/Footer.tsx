import Link from "next/link";
import { site, contactFor } from "@/data/site";
import type { Dictionary, Locale } from "@/dictionaries";

type FooterProps = {
  lang: Locale;
  dict: Dictionary;
};

export default function Footer({ lang, dict }: FooterProps) {
  const f = dict.footer;
  const c = contactFor(lang);
  return (
    <footer className="bg-forest pb-24 text-white lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">{c.brand}</p>
          <p className="mt-2 text-sm leading-relaxed text-mint-deep">{f.blurb}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-mint-deep">{f.linksTitle}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href={`/${lang}/san-pham`} className="hover:underline">{f.linkProducts}</Link></li>
            <li><Link href={`/${lang}/quy-trinh`} className="hover:underline">{f.linkProcess}</Link></li>
            <li><Link href={`/${lang}/gioi-thieu`} className="hover:underline">{f.linkAbout}</Link></li>
            <li><Link href={`/${lang}/lien-he`} className="hover:underline">{f.linkContact}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-mint-deep">{f.contactTitle}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              {c.contactLabel ? (
                <span className="block">{c.contactLabel}</span>
              ) : c.contactPerson && `${c.contactPerson} `}
              <a href={`tel:${c.phoneRaw}`} className="font-semibold hover:underline" data-contact={c.advertisingSales ? "advertising-sales" : undefined}>
                {c.phone}
              </a>{" "}
              {!c.contactLabel && f.zaloTag}
            </li>
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="hover:underline">{c.email}</a>
              </li>
            )}
            <li>{c.address}</li>
            <li>{c.workingHours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-mint-deep">
        © {new Date().getFullYear()} {c.legalName}. {f.copyrightTail}
        {(site.icp || site.psb) && (
          <p className="mt-2 flex flex-wrap justify-center gap-x-4">
            {site.icp && (
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                {site.icp}
              </a>
            )}
            {site.psb && (
              <a
                href={`https://beian.mps.gov.cn/#/query/webSearch?code=${site.psbCode}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {site.psb}
              </a>
            )}
          </p>
        )}
      </div>
    </footer>
  );
}
