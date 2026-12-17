"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { contactFor } from "@/data/site";
import ZaloIcon from "@/components/ZaloIcon";
import WeChatIcon from "@/components/WeChatIcon";

type ChatButtonProps = {
  lang: string;
  className?: string;
  iconClassName?: string;
  pulse?: boolean;
  ariaLabel?: string;
  children?: React.ReactNode;
};

// 越南语/英文：打开 Zalo；中文：网页无法直接加微信好友，改为复制微信号并提示
export default function ChatButton({
  lang,
  className = "",
  iconClassName = "h-5 w-5",
  pulse,
  ariaLabel,
  children,
}: ChatButtonProps) {
  const c = contactFor(lang);
  const [toast, setToast] = useState("");

  if (c.chat === "zalo") {
    return (
      <a
        href={c.chatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`bg-zalo text-white transition-colors hover:bg-zalo-dark ${pulse ? "zalo-pulse" : ""} ${className}`}
      >
        <ZaloIcon className={`${iconClassName} [--zalo-icon-text:#0068ff]`} />
        {children}
      </a>
    );
  }

  function copyWechat() {
    const copied = copyText(c.wechatId);
    setToast(
      copied
        ? `微信号 ${c.wechatId}（${c.contactPerson}）已复制，打开微信搜索添加即可`
        : `微信号 ${c.wechatId}（${c.contactPerson}），请打开微信搜索添加`
    );
    setTimeout(() => setToast(""), 3500);
  }

  return (
    <button
      type="button"
      data-wechat={c.wechatId}
      data-contact-person={c.contactPerson}
      onClick={copyWechat}
      aria-label={ariaLabel}
      className={`bg-wechat text-white transition-colors hover:bg-wechat-dark ${pulse ? "wechat-pulse" : ""} ${className}`}
    >
      <WeChatIcon className={iconClassName} />
      {children}
      {toast &&
        createPortal(
          <div
            role="status"
            className="fixed bottom-28 left-1/2 z-[60] w-max max-w-[90vw] -translate-x-1/2 rounded-full bg-ink/90 px-4 py-2.5 text-center text-sm font-medium text-white shadow-lg"
          >
            {toast}
          </div>,
          document.body
        )}
    </button>
  );
}

// http 下 navigator.clipboard 不可用，退回 execCommand
function copyText(text: string): boolean {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => {});
    return true;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  document.body.removeChild(ta);
  return ok;
}
