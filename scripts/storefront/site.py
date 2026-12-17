"""Build the Chinese storefront from the existing offline export and V18 public catalog."""
from html import escape
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BRAND = (HERE / 'brand.svg').read_text()
ARROW = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
BOOK = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>'
PICKS = ['NF-B03','NF-R005','NF-S03','NF-E013','NF-R021','NF-S001','NF-S049','NF-E029']
def title(en, zh, more=''):
    return f'<div class="nf-row"><div><p class="nf-kicker">{en}</p><h2>{zh}</h2></div>{more}</div>'

def card(group, item, home=False, visible=True):
    code, name = item
    label = group['name']
    tag = 'a' if home else 'button'
    href = f'href="../zh/catalog.html?style={code}#styles"' if home else 'type="button"'
    src = 'src' if visible else 'data-src'
    return f'''<{tag} {href} class="nf-tile" data-style="{code}" data-group="{label}" data-name="{name}" data-audience="{group['audience']}" {'' if visible else 'hidden'}>
      <span class="nf-photo"><img loading="lazy" {src}="../manual/{code}.webp" alt="{name} {label}" width="560" height="700"><i>↗</i></span>
      <span class="nf-meta"><strong>{name}</strong><span>{code}</span></span><small>{label}</small>
    </{tag}>'''

def home_head(head):
    head = re.sub(r'<link rel="preload" as="image" [^>]*>', '', head)
    assets = '<link rel="preload" as="image" href="../manual/hero.webp" fetchpriority="high">'
    # Start the image request before the large inline fonts.
    head = head.replace('<style>', assets + '<style>', 1)
    return head.replace('</head>', '<style>' + (HERE / 'home.css').read_text() + '</style></head>')


def making():
    stages = [
        ('面料选配', '根据袋型和用途选择布料克重，核对袋身与提手的配色。'),
        ('图案印刷', '对照确认稿，核对印花颜色、图案位置和标识大小。'),
        ('裁切成型', '按成品尺寸裁切面料，完成袋身封合和提手固定。'),
        ('成品检查', '装箱前检查袋身尺寸、接缝和印刷效果，清点成品数量。'),
    ]
    photos = ''.join(
        f'<img loading="lazy" src="../manual/quality-{i}.webp" alt="{name}工序示意" width="720" height="405" aria-hidden="{str(i != 0).lower()}">'
        for i, (name, _) in enumerate(stages))
    steps = ''.join(
        f'<button type="button" aria-pressed="{str(i == 0).lower()}"><span>0{i+1}</span>{name}</button>'
        for i, (name, _) in enumerate(stages))
    notes = ''.join(f'<p{"" if i == 0 else " hidden"}>{note}</p>' for i, (_, note) in enumerate(stages))
    return f'''<section class="nf-making" aria-labelledby="nf-making-title">
      <div class="nf-wrap nf-block nf-split">
        <div class="nf-process-photos">{photos}</div>
        <div class="nf-process-text">
          <p class="nf-kicker" lang="en">OUR FACTORY</p><h2 id="nf-making-title">从面料到成袋</h2>
          <p>南福包装位于浙江温州瑞安。工厂配备欧诺制袋机、印刷机和淋膜机，完成印刷、覆膜、裁切与成型，出厂前逐批检查。</p>
          <div class="nf-steps" role="group" aria-label="查看生产工序" hidden>{steps}</div>
          <div class="nf-step-note" aria-live="polite" aria-atomic="true">{notes}</div>
          <a class="nf-more" href="../zh/gioi-thieu.html">了解生产与品控 {ARROW}</a>
        </div>
      </div>
    </section>'''


def home(sections, products):
    faq = next(section for section in sections if 'id="buying-faq"' in section)
    faq = faq.replace('<div><h2', '<div><p class="nf-kicker" lang="en">FAQ</p><h2', 1)
    faq = faq.replace('下单前，您可能还想了解', '定制常见问题')
    picks = ''.join(card(*products[key], home=True) for key in PICKS[:4])
    icons = [
        ('M3 21V7l7 5V7l7 5 1-9h3v18H3Zm4-5h2m3 0h2m3 0h1','5,000','万个','工厂年产能'),
        ('M4 7h16l1 14H3L4 7Zm4 3V6a4 4 0 0 1 8 0v4','5,000','个','常规款起订'),
        ('M4 4h16v17H4zM8 2v4m8-4v4M4 10h16m-12 5 3 3 5-5','7–14','天','常规生产周期'),
        ('M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3','2–3','套','下单后免费设计方案')]
    stats = ''.join(f'<div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round"><path pathLength="1" d="{path}"/></svg><p><b>{num}</b> {unit}<small>{caption}</small></p></div>' for path,num,unit,caption in icons)
    return f'''<section class="nf-hero">
        <div class="nf-wrap"><div class="nf-story">
        <p class="nf-kicker"><svg viewBox="0 0 55 32" width="55" height="32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path pathLength="1" d="M2 30Q16 19 37 11M13 22Q13 10 23 3Q22 15 13 22M20 18Q31 15 39 22Q27 24 20 18M34 12Q39 3 53 2Q46 12 34 12M8 26Q20 23 26 29Q16 32 8 26"/>
          </svg>温州源头工厂<i aria-hidden="true"></i>全国发货</p>
        <h1><span class="nf-line"><span>无纺布袋定制</span></span><span class="nf-line"><span>让品牌被看见<span>。</span></span></span></h1>
        <p>从服装袋、鞋盒袋到品牌礼赠包装，<br>按需定制尺寸、配色与 LOGO 印花。</p>
        <div class="nf-actions"><a class="nf-btn" href="../zh/lien-he.html#quote">联系工厂询价 {ARROW}</a>
        <a class="nf-btn nf-outline" href="../zh/catalog.html">{BOOK} 浏览产品手册</a></div>
        </div></div>
        <div class="nf-stage">
          <div class="nf-frame" data-view="full">
            <img class="nf-hero-img" alt="深绿与米白橄榄枝图案的无纺布袋设计效果" src="../manual/hero.webp" width="1536" height="1024" fetchpriority="high">
          </div>
          <div class="nf-views" role="group" aria-label="查看手提袋细节" hidden>
            <button type="button" data-view="full" aria-pressed="true">全景</button>
            <button type="button" data-view="print" aria-pressed="false">印花</button>
            <button type="button" data-view="handle" aria-pressed="false">提手</button>
          </div>
        </div>
      </section>
      <section class="nf-numbers" aria-label="工厂与定制服务"><div class="nf-wrap">{stats}</div></section>
      <section class="nf-wrap nf-block" id="samples">
        {title('COLLECTION','精选款式',f'<a class="nf-more" href="../zh/catalog.html">查看全部 160 款 {ARROW}</a>')}
        <div class="nf-grid">{picks}</div>
        <a class="nf-palette" href="../zh/catalog.html#colors">
         <span class="nf-dots">{''.join(f'<i style="background:#{c}"></i>' for c in ['e8d5b6','c78d6d','983c43','7c95b4','adb5a0','315547'])}</span>
         <strong>108 色参考色卡</strong><span>从袋身到提手，搭配品牌色</span>{ARROW}</a>
      </section>
      {making()}{faq}{sections[-1]}'''

def catalog(groups, products, families, brands):
    ordered=PICKS+[code for code in products if code not in PICKS]
    items=''.join(card(*products[key],visible=i<16) for i,key in enumerate(ordered))
    filters=''.join(f'<button type="button" aria-pressed="false">{g["name"]}</button>' for g in groups)
    swatches=options=''
    for i,f in enumerate(families):
        buttons=''
        options+=f'<optgroup label="{f["name"]}">'
        for c in f['colors']:
            label=f'{c["code"]} · {c["name"]}'
            buttons+=f'<button type="button" data-color="{c["code"]}" aria-pressed="false"><i style="background:{c["hex"]}"></i>{c["name"]}<small>{c["code"]}</small></button>'
            options+=f'<option value="{c["code"]}" data-hex="{c["hex"]}">{label}</option>'
        options+='</optgroup>'
        swatches+=f'<div class="nf-swatches" {"" if i==0 else "hidden"}>{buttons}</div>'
    families_html=''.join(f'<button type="button" aria-pressed="{str(i==0).lower()}">{f["name"]}</button>' for i,f in enumerate(families))
    designs=''.join(f'<option value="{i}">{escape(brand)}</option>' for i,brand in enumerate(brands))
    return f'''<section class="nf-cover"><div class="nf-wrap">
        <div><p class="nf-kicker">NANFU COLLECTION</p><h1>产品手册</h1>
        <p>服装袋、鞋盒袋与 8 种风格的通用款，共 160 款设计参考。</p></div>
        <a class="nf-btn" href="../manual/nanfu-v18.pdf" download="南福包装产品手册.pdf">{BOOK} 下载手册 PDF <small>12 MB</small></a>
      </div></section>
      <nav class="nf-wrap nf-sections" aria-label="手册目录">
        <a href="#styles">款式库</a><a href="#colors">108 色卡</a><a href="#designs">设计案例</a><a href="../zh/gioi-thieu.html#capacity">生产与品控 ↗</a>
      </nav>
      <section class="nf-wrap nf-block" id="styles">
        <div class="nf-row"><h2>款式库</h2><input type="search" placeholder="搜索款号、名称或用途" aria-label="搜索款号、名称或用途" id="nf-search"></div>
        <div class="nf-filters" id="nf-filter"><button type="button" aria-pressed="true">全部</button>{filters}</div>
        <p id="nf-count" role="status">共 160 款</p><div class="nf-grid">{items}</div>
        <button type="button" class="nf-btn nf-outline" id="nf-load">查看更多款式 ↓</button>
      </section>
      <section id="colors"><div class="nf-wrap nf-block">
        {title('COLOR SELECTION','108 色参考色卡','<a class="nf-more" href="../manual/colors.pdf" download="南福包装108色卡.pdf">下载色卡 PDF ↓</a>')}
        <p>点击色块选定参考色，询价时会带上色号。实际颜色以实物色卡和打样为准。</p>
        <div class="nf-filters" id="nf-family">{families_html}</div>{swatches}
        <div id="nf-selection" hidden><strong role="status"></strong><button type="button">清除</button><a href="#styles">搭配款式 ↑</a><a class="nf-btn" href="../zh/lien-he.html#quote">按此色询价</a></div>
      </div></section>
      <section class="nf-wrap nf-block" id="designs">
        {title('DESIGN SERVICE','品牌设计案例','<select aria-label="切换设计案例" id="nf-example">'+designs+'</select>')}
        <p>下单后，设计师会根据品牌名称、LOGO 和偏好配色，免费提供 2–3 套方案，并一对一调整。以下为设计示例，仅供选款参考。</p>
        <div class="nf-demonstration">{''.join(f'<figure><img loading="lazy" src="../manual/design-0-{j}.webp" alt="设计效果 {letter}"><figcaption>方案 {letter}</figcaption></figure>' for j,letter in enumerate('ABC'))}</div>
        <a class="nf-more" href="../zh/lien-he.html#quote">咨询品牌定制 {ARROW}</a>
      </section>
      <dialog id="nf-detail" aria-labelledby="nf-name">
        <button class="nf-close" aria-label="关闭" type="button" autofocus>×</button>
        <div class="nf-detail-body"><div class="nf-visual"><img alt=""><button type="button" aria-label="上一款">‹</button><button type="button" aria-label="下一款">›</button></div>
         <div class="nf-info"><p class="nf-kicker" id="nf-code"></p><h2 id="nf-name"></h2><p id="nf-for"></p>
         <label for="nf-choice">选择参考色</label><div class="nf-select"><i></i><select id="nf-choice"><option value="">沿用图中配色</option>{options}</select></div>
         <p class="nf-note">图片为款式参考，颜色以打样为准。</p>
         <div class="nf-actions"><a class="nf-btn" id="nf-inquire">按此款询价 {ARROW}</a></div>
         </div></div>
      </dialog>'''

def factory():
    def gallery(prefix, captions):
        return ''.join(f'<figure><img loading="lazy" src="../manual/{prefix}-{i}.webp" alt="{caption}"><figcaption>{caption}</figcaption></figure>' for i,caption in enumerate(captions))
    return f'''<section class="nf-cover"><div class="nf-wrap"><div>
      <p class="nf-kicker">浙江 · 温州 · 瑞安</p><h1>温州南福包装新材料科技有限公司</h1>
      <p>专注无纺布袋生产与定制印刷，为服饰零售、鞋履门店、品牌礼赠和活动宣传提供包装定制。</p>
      </div><a class="nf-btn" href="tel:13587521013">曹经理　135 8752 1013</a></div></section>
      <section class="nf-wrap nf-block" id="capacity">
      {title('EQUIPMENT & CAPACITY','生产设备与产能','<strong class="nf-more">年产能 5,000 万个</strong>')}
      <div class="nf-demonstration">{gallery('equipment',['欧诺制袋机','印刷机','淋膜机'])}</div>
      <p>工厂可按需提供图案印刷、面料淋膜复合、裁切与封合成型服务。</p>
      </section>
      <section class="nf-work"><div class="nf-wrap nf-block">
      {title('QUALITY CONTROL','生产与品控')}
      <div class="nf-grid">{gallery('quality',['01　面料选配','02　图案印刷','03　裁切成型','04　成品检查'])}</div>
      <p>从布料克重、印花配色到袋身尺寸，按确认样稿逐项核对。装箱前检查缝线、印刷与数量。</p>
      </div></section>'''

def build(out):
    data=json.loads((out/'manual/collection.json').read_text())
    groups=data['groups']
    products={item[0]:(group,item) for group in groups for item in group['items']}
    base={name:(out/'zh'/f'{name}.html').read_text() for name in ('index','san-pham','quy-trinh','gioi-thieu','lien-he')}
    assert 'nf-hero' not in base['index'], 'Start from the plain offline export'
    base['catalog']=base['san-pham']
    css=(HERE/'style.css').read_text()
    for name,html in base.items():
        head, body=html.split('<main class="flex-1">',1)
        main, tail=body.split('</main>',1)
        sections=re.findall(r'<section\b.*?</section>',main,re.S)
        head=re.sub(r'<header.*?<nav ',lambda m:m[0].split('<a ')[0]+
            f'<a class="nf-logo" href="../zh/index.html">{BRAND}<span>南福包装<small>NANFU PACKAGING</small></span></a><nav ',head,count=1,flags=re.S)
        nav={'index':'首页','catalog':'产品手册','san-pham':'产品中心','quy-trinh':'下单流程','gioi-thieu':'关于工厂','lien-he':'联系我们'}
        anchors=''.join(f'<a class="nf-nav" href="../zh/{slug}.html"'+(' aria-current="page"' if slug==name else '')+'>'+label+'</a>' for slug,label in nav.items())
        head=re.sub(r'(?<=aria-label="主菜单">).*?(?=<div )',anchors,head,count=1)
        head=head.replace('</head>','<style>'+css+'</style></head>')
        head=head.replace('<body ',f'<body data-page="{name}" ',1)
        tail=tail.replace('<li><a class="hover:underline"','<li><a href="../zh/catalog.html">产品手册</a></li><li><a class="hover:underline"',1)
        script=''
        if name=='index':
            head=home_head(head)
            main=home(sections,products)
            script=(HERE/'home.js').read_text()
            main=main.replace('今天发送 LOGO — 3 个工作日拿到效果图','把你的品牌，做成一只好袋。').replace('免费报价，无任何约束。直接与工厂沟通，没有中间销售。','发送款号、尺寸和数量，直接联系南福包装销售部。')
        elif name=='catalog':
            head=re.sub(r'<title>.*?</title>','<title>产品手册 · 160 款无纺布袋与 108 色卡 | 南福包装官网</title>',head)
            head=re.sub(r'<meta name="description"[^>]*>','<meta name="description" content="按款号或风格查看服装袋、鞋盒袋及 128 款通用设计，选配 108 色并联系南福包装询价。">',head)
            head=head.replace('../zh/san-pham.html">中文','../zh/catalog.html">中文')
            main=catalog(groups,products,data['colors'],data['brands'])
            script=(HERE/'catalog.js').read_text()
        elif name=='gioi-thieu':
            main=factory()+sections[-1]
            # Preserve the factory photo gallery from the homepage.
            gallery=re.search('<section id="factory".*?</section>',base['index'],re.S).group()
            gallery=gallery.replace('href="../zh/gioi-thieu.html">进一步了解工厂 →','href="../zh/lien-he.html?request=sample#quote">咨询布料样品 →')
            main=main.replace(sections[-1],gallery+sections[-1])
        elif name=='quy-trinh':
            main=main.replace('工厂用您的 LOGO 做出完整袋子效果图：印刷位置、字体大小、布料颜色。满意为止随意修改——完全免费，无需定金。','设计师与您一对一沟通，确认 LOGO 位置、字体和配色。下单后免费提供 2–3 套设计方案并协助优化。')
        elif name=='san-pham':
            applications=re.search('<section id="applications".*?</section>',base['index'],re.S).group()
            main=main.replace(sections[4],applications+sections[4])
            main=main.replace('</nav>','<a class="nf-more" href="../zh/catalog.html">浏览 160 款手册 ↗</a></nav>',1)
        elif name=='lien-he':
            models={code: [i[1],g['name'] if g['name'] in ['服装袋','鞋盒袋'] else '通用款无纺布袋'] for code,(g,i) in products.items()}
            shades={c['code']:c['name'] for f in data['colors'] for c in f['colors']}
            script='const models='+json.dumps(models,ensure_ascii=False)+';const shades='+json.dumps(shades,ensure_ascii=False)+';'+(HERE/'inquiry.js').read_text()
            main=main.replace('或留下报价需求','填写报价需求')
        if name=='catalog':
            head=head.replace('无纺布袋定制印 LOGO，工厂直供价','南福包装 · 160 款产品手册与 108 色卡')
        if script: tail=tail.replace('</body>','<script>\n(function(){\n'+script+'\n})();\n</script></body>')
        page=head+'<main class="flex-1">'+main+'</main>'+tail
        assert page.count('class="nf-nav"')==6
        (out/'zh'/f'{name}.html').write_text(page)
