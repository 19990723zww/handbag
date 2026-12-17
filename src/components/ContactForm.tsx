"use client";

import { useEffect, useState } from "react";
import { products, type ProductSlug } from "@/data/products";
import { contactFor } from "@/data/site";
import { getBuyingGuide } from "@/data/buying-guide";
import { tpl, type Dictionary } from "@/dictionaries";
import ChatButton from "@/components/ChatButton";

type ContactFormProps = {
  lang: string;
  labels: Dictionary["form"];
  productNames: Record<ProductSlug, string>;
};

// Form không cần backend: soạn sẵn nội dung, khách bấm gửi qua Zalo/email.
// Khi có backend thật, thay handleSubmit bằng fetch tới API của bạn.
export default function ContactForm({ lang, labels, productNames }: ContactFormProps) {
  const c = contactFor(lang);
  const guide = getBuyingGuide(lang);
  const specs = guide.form;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [productName, setProductName] = useState(productNames[products[0].slug]);
  const [quantity, setQuantity] = useState(labels.qtyOptions[0][0]);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [size, setSize] = useState("");
  const [weight, setWeight] = useState("");
  const [printing, setPrinting] = useState("");
  const [deadline, setDeadline] = useState("");
  const [use, setUse] = useState("");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const slug = query.get("product");
    if (products.some((p) => p.slug === slug)) {
      setProductName(productNames[slug as ProductSlug]);
    }
    setUse((query.get("use") ?? "").slice(0, 200));
    if (query.get("request") === "sample") {
      setNote(guide.sampleRequest);
      setProductName(labels.productUnknown);
    }
  }, [productNames, guide.sampleRequest, labels.productUnknown]);

  const message = [
    tpl(labels.msgGreeting, { name: c.brand }),
    `- ${labels.msgName}: ${name}`,
    `- ${labels.msgPhone}: ${phone}`,
    `- ${labels.msgProduct}: ${productName}`,
    `- ${labels.msgQty}: ${quantity} ${labels.msgQtyUnit}`,
    use ? `- ${specs.use}: ${use}` : "",
    size ? `- ${specs.size}: ${size}` : "",
    weight ? `- ${specs.weight}: ${weight}` : "",
    printing ? `- ${specs.printing}: ${printing}` : "",
    deadline ? `- ${specs.deadline}: ${deadline}` : "",
    note ? `- ${labels.msgNote}: ${note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(labels.copy, message);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6">
        <p className="text-lg font-bold text-forest">{labels.submittedHeading}</p>
        <p className="mt-1 text-sm text-soft">{labels.submittedSub}</p>
        <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-mint p-4 text-sm leading-relaxed text-ink">
          {message}
        </pre>
        <div className="mt-4 grid gap-2 sm:grid-cols-2" aria-live="polite">
          <button
            type="button"
            onClick={copyMessage}
            className="rounded-full border border-leaf py-3 font-semibold text-leaf transition-colors hover:bg-mint"
          >
            {copied ? labels.copied : labels.copy}
          </button>
          <ChatButton
            lang={lang}
            className="flex items-center justify-center gap-2 rounded-full py-3 font-bold"
          >
            {labels.openZalo}
          </ChatButton>
        </div>
        {c.email && (
          <a
            href={`mailto:${c.email}?subject=${encodeURIComponent(labels.emailSubject)}&body=${encodeURIComponent(message)}`}
            className="mt-3 block text-center text-sm text-soft underline"
          >
            {labels.orEmail}
          </a>
        )}
        <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-sm font-semibold text-leaf underline">{specs.edit}</button>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border border-line bg-white p-6"
      data-contact={JSON.stringify(c)}
      data-specs={JSON.stringify(specs)}
      data-sample-request={guide.sampleRequest}
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-medium text-soft">
            {labels.name}
          </label>
          <input
            id="cf-name"
            required
            autoComplete="name"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={labels.namePh}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2.5"
          />
        </div>
        <div>
          <label htmlFor="cf-phone" className="text-sm font-medium text-soft">
            {labels.phone}
          </label>
          <input
            id="cf-phone"
            required
            type="tel"
            autoComplete="tel"
            maxLength={60}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={labels.phonePh}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2.5"
          />
        </div>
        <div>
          <label htmlFor="cf-product" className="text-sm font-medium text-soft">
            {labels.product}
          </label>
          <select
            id="cf-product"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5"
          >
            {products.map((p) => (
              <option key={p.slug} value={productNames[p.slug]} data-product-slug={p.slug}>
                {productNames[p.slug]}
              </option>
            ))}
            <option value={labels.productUnknown}>{labels.productUnknown}</option>
          </select>
        </div>
        <div>
          <label htmlFor="cf-qty" className="text-sm font-medium text-soft">
            {labels.qty}
          </label>
          <select
            id="cf-qty"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5"
          >
            {labels.qtyOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <fieldset className="mt-6 border-t border-line pt-5">
        <legend className="px-1 text-sm font-bold text-forest">{specs.specsTitle}</legend>
        <p className="mb-4 text-xs text-soft">{specs.optional}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-size" className="text-sm font-medium text-soft">{specs.size}</label>
            <input id="cf-size" value={size} maxLength={120} onChange={(e) => setSize(e.target.value)} placeholder={specs.sizePlaceholder} className="mt-1 w-full rounded-lg border border-line px-3 py-2.5" />
          </div>
          <div>
            <label htmlFor="cf-weight" className="text-sm font-medium text-soft">{specs.weight}</label>
            <select id="cf-weight" value={weight} onChange={(e) => setWeight(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5">
              {specs.weightOptions.map((option, i) => <option key={option} value={i === 0 ? "" : option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cf-printing" className="text-sm font-medium text-soft">{specs.printing}</label>
            <select id="cf-printing" value={printing} onChange={(e) => setPrinting(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5">
              {specs.printingOptions.map((option, i) => <option key={option} value={i === 0 ? "" : option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cf-deadline" className="text-sm font-medium text-soft">{specs.deadline}</label>
            <input id="cf-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="mt-1 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-use" className="text-sm font-medium text-soft">{specs.use}</label>
            <input id="cf-use" value={use} maxLength={200} onChange={(e) => setUse(e.target.value)} className="mt-1 w-full rounded-lg border border-line px-3 py-2.5" />
          </div>
        </div>
      </fieldset>
      <div className="mt-4">
        <label htmlFor="cf-note" className="text-sm font-medium text-soft">
          {labels.note}
        </label>
        <textarea
          id="cf-note"
          rows={3}
          maxLength={2000}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={labels.notePh}
          className="mt-1 w-full rounded-lg border border-line px-3 py-2.5"
        />
      </div>
      <button
        type="submit"
        className="mt-5 w-full rounded-full bg-leaf py-3.5 text-base font-bold text-white transition-colors hover:bg-leaf-dark"
      >
        {labels.submit}
      </button>
      <p className="mt-2 text-center text-xs text-soft">{labels.privacy}</p>
    </form>
  );
}
