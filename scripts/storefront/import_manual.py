"""Extract the customer-facing V18 PDF and allowlisted fields for the static catalog."""
import json
from pathlib import Path
import re
import subprocess
import fitz

ROOT = Path(__file__).resolve().parents[2]
MANUAL = ROOT / '产品手册/服装通用128款版V18'
OUT = ROOT / 'html-version/manual'
OUT.mkdir(exist_ok=True)
doc = fitz.open(MANUAL / '南福包装产品手册_服装版.pdf')
assert len(doc)==20

def read(name):
    return json.loads((MANUAL / '制作源文件' / (name+'.json')).read_text())

def save_image(index, slot, name, width=560):
    pix = doc.extract_image(doc[index].get_images()[slot][0])
    subprocess.run(['cwebp','-quiet','-q','84','-resize',str(width),'0','-o',str(OUT / (name+'.webp')),'--','-'],input=pix['image'], check=True)

entries = {item['reference']:item for item in read('产品名称与款号')}
groups=[]
for index,page in enumerate(read('分类与页序')[3:13],3):
    title=['服装袋','鞋盒袋'][index-3] if index <5 else page['title'].split(' ·')[0]
    codes = re.findall(r'NF-[A-Z0-9-]+', doc[index].get_text())
    assert len(codes)==len(doc[index].get_images())==len(page['references'])==16
    items=[]
    for slot,ref in enumerate(page['references']):
        item=entries[ref]
        assert codes[slot]==item['code']
        items.append([item['code'],item['chinese']])
        save_image(index,slot,item['code'])
    groups.append(dict(name=title, audience=page.get('audience', '服装门店 · 品牌零售' if index==3 else '鞋履门店 · 宽底包装'),items=items))
assert len({code for group in groups for code,_ in group['items']})==160
colors=read('108色与分组')['families']
assert sum(len(f['colors']) for f in colors)==108
brands=[x['brand'] for x in read('品牌Logo与设计方案映射')]
i=0
for page in range(15,18):
    for row in range(len(doc[page].get_images())//4):
        for j in range(3):
            save_image(page,row*4+j+1,f'design-{i}-{j}',520)
        i+=1
assert i==len(brands)==10
for page,name in [(1,'workshop'),(2,'equipment'),(18,'quality')]:
    for j in range(len(doc[page].get_images())):
        save_image(page,j,f'{name}-{j}', 1000 if name=='workshop' else 720)
(OUT/'collection.json').write_text(json.dumps(dict(groups=groups,colors=colors,brands=brands),ensure_ascii=False,separators=(',',':')))
def omit_machine_counts(pdf):
    """Remove only the standalone machine counts in the web copy of the V18 manual."""
    page = pdf[2]
    original = page.get_text()
    assert '生产设备与产能' in original
    counts = re.findall(r'^\d+ 台$', original, re.M)
    if not counts:
        return
    for count in set(counts):
        for rect in page.search_for(count):
            page.add_redact_annot(rect, fill=False)
    page.apply_redactions(images=0, graphics=0)
    assert page.get_text() == re.sub(r'^\d+ 台\n', '', original, flags=re.M)


for source,target in [('南福包装产品手册_服装版.pdf','nanfu-v18.pdf'),('南福包装_108色袋型色卡.pdf','colors.pdf')]:
    with fitz.open(MANUAL/source) as pdf:
        assert all(not l.get('uri') or l['uri'].startswith(('tel:','https://www.nanfupack.cn','https://nanfupack.cn')) for page in pdf for l in page.get_links())
        if target == 'nanfu-v18.pdf':
            omit_machine_counts(pdf)
        text=[page.get_text() for page in pdf]
        pdf.rewrite_images(dpi_threshold=240,dpi_target=200,quality=84)
        pdf.save(OUT/target,garbage=1,deflate=True)
        assert [page.get_text() for page in fitz.open(OUT/target)] == text
        print(target,(OUT/target).stat().st_size)
