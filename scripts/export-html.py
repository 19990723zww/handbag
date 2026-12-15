#!/usr/bin/env python3
"""把 Next.js 站点导出为可双击打开的纯 HTML 版本（html-version/）。

用法：可直接从静态构建读取，或先启动 Next.js 服务。
  NEXT_OUTPUT=export npm run build
  python3 scripts/export-html.py --from-out

结构：html-version/index.html（跳转到中文首页）+ vi/ en/ zh/ 三个
语言文件夹。原理：抓取每页渲染后的 HTML → 内联 CSS 与字体（base64）→
移除 React 运行时 → 注入原生 JS 恢复交互（估价器、手机菜单、报价表单）。
改了 src/ 里的内容后重新跑一遍即可同步。
"""

import base64
import json
import pathlib
import re
import shutil
import sys
import urllib.parse
import urllib.request

BASE = "http://localhost:3000"
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "html-version"
QUOTE = ROOT / "scripts" / "bag-quote"
FROM_OUT = "--from-out" in sys.argv
LANGS = ["vi", "en", "zh"]
PAGES = {
    "index": "",
    "san-pham": "/san-pham",
    "quy-trinh": "/quy-trinh",
    "gioi-thieu": "/gioi-thieu",
    "lien-he": "/lien-he",
}


def fetch(url: str) -> bytes:
    if FROM_OUT:
        relative = urllib.parse.urlsplit(url).path.lstrip("/")
        target = (ROOT / "out" / relative).resolve()
        if not target.is_relative_to((ROOT / "out").resolve()):
            raise ValueError("Invalid static asset path")
        return (target / "index.html" if target.is_dir() else target).read_bytes()
    with urllib.request.urlopen(url) as r:
        return r.read()


def extract_products():
    src = (ROOT / "src/data/products.ts").read_text()
    prods = []
    for m in re.finditer(r'slug: "([^"]+)"(.*?)art:', src, re.S):
        tiers = [
            {"quantity": int(q), "price": int(p)}
            for q, p in re.findall(r"quantity: (\d+), price: (\d+)", m.group(2))
        ]
        prods.append({"slug": m.group(1), "tiers": tiers})
    return prods


def extract_site():
    src = (ROOT / "src/data/site.ts").read_text()
    get = lambda k: re.search(rf'{k}: "([^"]+)"', src).group(1)
    return {"name": get("name"), "zaloUrl": get("zaloUrl"), "email": get("email")}


DICT_KEYS = [
    "numberLocale",
    "currency",
    "perUnit",
    "submittedHeading",
    "submittedSub",
    "copy",
    "copied",
    "openZalo",
    "orEmail",
    "emailSubject",
    "msgGreeting",
    "msgName",
    "msgPhone",
    "msgProduct",
    "msgQty",
    "msgQtyUnit",
    "msgNote",
]


def extract_strings(lang: str) -> dict:
    src = (ROOT / f"src/dictionaries/{lang}.ts").read_text()
    out = {}
    for key in DICT_KEYS:
        m = re.search(rf'\b{key}: "([^"]*)"', src)
        out[key] = m.group(1) if m else ""
    return out


CSS_CACHE: dict[str, str] = {}


def inline_css(href: str) -> str:
    if href not in CSS_CACHE:
        css = fetch(BASE + href).decode()

        def to_data_uri(m: re.Match) -> str:
            url = m.group(2)
            if url.startswith("data:"):
                return m.group(0)
            data = fetch(urllib.parse.urljoin(BASE + href, url))
            ext = url.rsplit(".", 1)[-1].split("?")[0]
            mime = {"woff2": "font/woff2", "woff": "font/woff", "ttf": "font/ttf"}.get(
                ext, "application/octet-stream"
            )
            return f"url(data:{mime};base64,{base64.b64encode(data).decode()})"

        CSS_CACHE[href] = re.sub(r"""url\((["']?)([^)"']+)\1\)""", to_data_uri, css)
    return CSS_CACHE[href]


def build_runtime_js(products, site, strings, extra_js="") -> str:
    return (
        "<script>\n(function(){\n"
        f"var DATA={json.dumps(products)};\n"
        f"var SITE={json.dumps(site, ensure_ascii=False)};\n"
        f"var T={json.dumps(strings, ensure_ascii=False)};\n"
        + r"""
function fmt(n){return n.toLocaleString(T.numberLocale)+T.currency}

// ---- 估价器 ----
var sel=document.getElementById('qq-product');
if(sel){
  var box=sel.parentElement;
  while(box&&!box.querySelector('[role="group"]'))box=box.parentElement;
  var btns=Array.prototype.slice.call(box.querySelectorAll('[role="group"] button'));
  var priceEl=box.querySelector('.text-2xl');
  var totalEl=box.querySelector('.text-lg');
  var idx=0;
  function upd(){
    var p=DATA.filter(function(d){return d.slug===sel.value})[0]||DATA[0];
    var i=Math.min(idx,p.tiers.length-1),t=p.tiers[i];
    priceEl.innerHTML=fmt(t.price)+'<span class="text-sm font-medium text-soft"> '+T.perUnit+'</span>';
    totalEl.textContent=fmt(t.price*t.quantity);
    btns.forEach(function(b,j){
      var on=j===i;
      b.className='rounded-lg border py-2 text-sm font-semibold transition-colors '+(on?'border-leaf bg-leaf text-white':'border-line bg-white text-ink hover:border-leaf');
      b.setAttribute('aria-pressed',on?'true':'false');
    });
  }
  btns.forEach(function(b,j){b.addEventListener('click',function(){idx=j;upd();})});
  sel.addEventListener('change',upd);
}

// ---- 微信联系（保留中文页的真实联系方式） ----
function copyText(value){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(value);
  var ta=document.createElement('textarea');
  ta.value=value;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
  var ok=false;try{ok=document.execCommand('copy')}catch(e){}
  ta.remove();return ok?Promise.resolve():Promise.reject();
}
document.addEventListener('click',function(e){
  var button=e.target.closest('[data-wechat]');
  if(!button)return;
  var id=button.getAttribute('data-wechat');
  copyText(id).then(function(){window.alert('微信号 '+id+' 已复制，请打开微信搜索添加。')})
    .catch(function(){window.prompt('微信号',id)});
});

// ---- 手机菜单（从桌面导航克隆链接，语言切换器除外）----
var mbtn=document.querySelector('header button[aria-expanded]');
if(mbtn){
  var links=Array.prototype.slice.call(document.querySelectorAll('header nav a'))
    .filter(function(a){return !a.closest('div[aria-label]')});
  function labelOf(a){
    var t=Array.prototype.filter.call(a.childNodes,function(n){return n.nodeType===3})
      .map(function(n){return n.textContent}).join('').trim();
    return t||a.textContent.trim();
  }
  var menu=document.createElement('nav');
  menu.className='border-t border-line bg-white px-4 pb-4 lg:hidden';
  menu.style.display='none';
  menu.setAttribute('aria-label','menu');
  menu.innerHTML=links.map(function(a){
    if(a.href.indexOf('zalo.me')>=0){
      return '<a href="'+a.getAttribute('href')+'" target="_blank" rel="noopener noreferrer" class="mt-4 flex items-center justify-center gap-2 rounded-full bg-zalo py-3 font-semibold text-white">'+labelOf(a)+'</a>';
    }
    return '<a href="'+a.getAttribute('href')+'" class="block border-b border-line py-3 text-base font-medium text-ink">'+labelOf(a)+'</a>';
  }).join('');
  mbtn.closest('header').appendChild(menu);
  var wechat=document.querySelector('header nav button[data-wechat]');
  if(wechat){
    var mobileChat=wechat.cloneNode(true);
    mobileChat.className='mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-wechat py-3 font-semibold text-white';
    menu.appendChild(mobileChat);
  }
  mbtn.addEventListener('click',function(){
    var open=menu.style.display!=='none';
    menu.style.display=open?'none':'block';
    mbtn.setAttribute('aria-expanded',open?'false':'true');
  });
}

// ---- 报价表单 ----
var nameEl=document.getElementById('cf-name');
if(nameEl){
  var form=nameEl.closest('form');
  var contact=JSON.parse(form.getAttribute('data-contact')||'{}');
  var specs=JSON.parse(form.getAttribute('data-specs')||'{}');
  var query=new URLSearchParams(window.location.search);
  var product=query.get('product');
  Array.prototype.forEach.call(form.querySelectorAll('[data-product-slug]'),function(option){
    if(option.getAttribute('data-product-slug')===product)document.getElementById('cf-product').value=option.value;
  });
  document.getElementById('cf-use').value=(query.get('use')||'').slice(0,200);
  if(query.get('request')==='sample'){
    document.getElementById('cf-note').value=form.getAttribute('data-sample-request')||'';
    var options=document.getElementById('cf-product').options;
    document.getElementById('cf-product').value=options[options.length-1].value;
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){return document.getElementById(id).value};
    var msg=T.msgGreeting.replace('{name}',contact.brand||SITE.name)
      +'\n- '+T.msgName+': '+v('cf-name')
      +'\n- '+T.msgPhone+': '+v('cf-phone')
      +'\n- '+T.msgProduct+': '+v('cf-product')
      +'\n- '+T.msgQty+': '+v('cf-qty')+' '+T.msgQtyUnit;
    [['use','cf-use'],['size','cf-size'],['weight','cf-weight'],['printing','cf-printing'],['deadline','cf-deadline']].forEach(function(field){
      if(v(field[1]))msg+='\n- '+specs[field[0]]+': '+v(field[1]);
    });
    if(v('cf-note'))msg+='\n- '+T.msgNote+': '+v('cf-note');
    var div=document.createElement('div');
    div.className='rounded-2xl border border-line bg-white p-6';
    div.innerHTML='<p class="text-lg font-bold text-forest"></p>'
      +'<p class="mt-1 text-sm text-soft"></p>'
      +'<pre class="mt-4 whitespace-pre-wrap break-words rounded-xl bg-mint p-4 text-sm leading-relaxed text-ink"></pre>'
      +'<div class="mt-4 grid gap-2 sm:grid-cols-2">'
      +'<button type="button" class="rounded-full border border-leaf py-3 font-semibold text-leaf transition-colors hover:bg-mint" data-copy></button>'
      +'<span data-chat></span></div>'
      +'<a class="mt-3 block text-center text-sm text-soft underline" data-mail></a>'
      +'<button type="button" class="mt-5 text-sm font-semibold text-leaf underline" data-edit></button>';
    div.children[0].textContent=T.submittedHeading;
    div.children[1].textContent=T.submittedSub;
    div.querySelector('pre').textContent=msg;
    var chat=document.createElement(contact.chat==='wechat'?'button':'a');
    chat.className='flex w-full items-center justify-center gap-2 rounded-full py-3 font-bold text-white '+(contact.chat==='wechat'?'bg-wechat':'bg-zalo');
    chat.textContent=T.openZalo;
    if(contact.chat==='wechat'){
      chat.type='button';chat.setAttribute('data-wechat',contact.wechatId);
    }else{
      chat.href=contact.chatUrl||SITE.zaloUrl;chat.target='_blank';chat.rel='noopener noreferrer';
    }
    div.querySelector('[data-chat]').replaceWith(chat);
    var mail=div.querySelector('[data-mail]');
    mail.textContent=T.orEmail;
    mail.href='mailto:'+contact.email
      +'?subject='+encodeURIComponent(T.emailSubject)
      +'&body='+encodeURIComponent(msg);
    if(!contact.email)mail.remove();
    var cp=div.querySelector('[data-copy]');
    cp.textContent=T.copy;
    cp.addEventListener('click',function(){
      copyText(msg).then(function(){
        cp.textContent=T.copied;
        setTimeout(function(){cp.textContent=T.copy},2000);
      }).catch(function(){window.prompt('Copy:',msg)});
    });
    var edit=div.querySelector('[data-edit]');
    edit.textContent=specs.edit;
    edit.addEventListener('click',function(){div.replaceWith(form)});
    form.replaceWith(div);
  });
}
"""
        + extra_js
        + """})();
</script>"""
    )


def add_bag_quote(html: str, page: str) -> str:
    """人民币报价仅用于中文站，内联资源以便离线打开。"""
    if page == "san-pham":
        link = (
            '<a href="lien-he.html#bag-quote" class="rounded-full bg-leaf px-4 py-1.5 '
            'text-sm font-semibold text-white hover:bg-leaf-dark">按尺寸快速报价 →</a>'
        )
        return html.replace('</nav></div></section>', link + '</nav></div></section>', 1)

    css = (QUOTE / "calculator.css").read_text()
    section = (QUOTE / "calculator.html").read_text()
    html = html.replace("</head>", f"<style>\n{css}</style></head>", 1)
    if page == "index":
        html = html.replace(
            'href="../zh/lien-he.html">获取报价</a>',
            'href="#bag-quote">按尺寸报价</a>', 1
        )
        return html.replace('<section id="applications"', section + '<section id="applications"', 1)
    return html.replace('</section>', '</section>' + section, 1)


def process(html: str, runtime_js: str) -> str:
    html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
    html = re.sub(r"<script\b[^>]*/>", "", html)

    def replace_link(m: re.Match) -> str:
        tag = m.group(0)
        href_m = re.search(r'href="([^"]+)"', tag)
        if not href_m or "/_next/" not in href_m.group(1):
            return tag
        if 'rel="stylesheet"' in tag:
            return "<style>" + inline_css(href_m.group(1)) + "</style>"
        return ""

    html = re.sub(r"<link\b[^>]*>", replace_link, html)
    html = html.replace('<link rel="icon" href="/favicon.ico"/>', "")

    # Both next start and trailingSlash static exports; preserve queries/fragments.
    routes = {
        f"/{lang}{route}": f"../{lang}/{name}.html"
        for lang in LANGS
        for name, route in PAGES.items()
    }

    def rewrite_route(m: re.Match) -> str:
        href = m.group(1)
        parts = urllib.parse.urlsplit(href)
        target = routes.get(parts.path.rstrip("/"))
        if target and not parts.scheme and not parts.netloc:
            return f'href="{target}{href[len(parts.path):]}"'
        return m.group(0)

    html = re.sub(r'href="([^"]+)"', rewrite_route, html)

    html = html.replace('src="/products/', 'src="../products/')
    html = html.replace('src="/factory/', 'src="../factory/')
    html = html.replace('src="/showcase/', 'src="../showcase/')
    html = html.replace('href="/showcase/', 'href="../showcase/')
    html = html.replace('href="/favicon.ico', 'href="../favicon.ico')

    html = html.replace(
        "</body>",
        "<!-- Bản tĩnh xuất từ Next.js. Muốn sửa: đổi nội dung trong src/ rồi chạy lại scripts/export-html.py -->\n"
        + runtime_js
        + "</body>",
    )
    return html


def main():
    products = extract_products()
    site = extract_site()
    for lang in LANGS:
        (OUT / lang).mkdir(parents=True, exist_ok=True)
        strings = extract_strings(lang)
        for name, route in PAGES.items():
            html = fetch(f"{BASE}/{lang}{route}").decode()
            calculator = lang == "zh" and name in ("index", "lien-he")
            extra_js = (QUOTE / "calculator.js").read_text() if calculator else ""
            html = process(html, build_runtime_js(products, site, strings, extra_js))
            if calculator or (lang == "zh" and name == "san-pham"):
                html = add_bag_quote(html, name)
                if 'href="#bag-quote"' not in html and name == "index":
                    raise ValueError("中文首页缺少按尺寸报价入口")
                marker = 'id="bag-quote"' if calculator else 'href="lien-he.html#bag-quote"'
                if marker not in html:
                    raise ValueError(f"未找到报价计算器的插入位置: {lang}/{name}")
            (OUT / lang / f"{name}.html").write_text(html)
        print(f"  {lang}/ ({len(PAGES)} pages)")

    for asset in ("products", "factory", "showcase"):
        asset_dir = ROOT / "public" / asset
        if asset_dir.is_dir():
            shutil.copytree(asset_dir, OUT / asset, dirs_exist_ok=True)
            print(f"  {asset}/ (images)")

    shutil.copy2(ROOT / "src/app/favicon.ico", OUT / "favicon.ico")

    (OUT / "index.html").write_text(
        '<!DOCTYPE html><html lang="zh-Hans"><head><meta charset="utf-8">'
        '<meta http-equiv="refresh" content="0;url=zh/index.html">'
        f"<title>{site['name']}</title></head>"
        '<body><a href="zh/index.html">中文</a> · '
        '<a href="en/index.html">English</a> · '
        '<a href="vi/index.html">Tiếng Việt</a></body></html>'
    )
    print(f"OK -> {OUT}")


if __name__ == "__main__":
    main()
