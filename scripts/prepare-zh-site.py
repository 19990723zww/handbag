"""Overlay the offline Chinese HTML on a directory-style web export, keeping /zh/.../ URLs."""
import argparse
import shutil
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1] / 'html-version' / 'zh'
PAGES = ('index', 'san-pham', 'lien-he', 'quy-trinh', 'gioi-thieu')

# Use native navigation to the standalone Chinese site. Next's preloaded
# router data still describes the original React pages.
LANG_SWITCH = """<script id="zh-document-links">
window.addEventListener('click', function (event) {
  if (event.target.closest('a[href^="/zh/"]')) event.stopPropagation();
}, true);
</script>"""


def prepare(target: Path):
    shutil.copytree(SOURCE.parent/'manual', target/'manual', dirs_exist_ok=True, ignore=shutil.ignore_patterns('*.json','.DS_Store'))
    for name in (*PAGES, 'catalog'):
        html = (SOURCE / f'{name}.html').read_text()
        for lang in ('zh', 'en', 'vi'):
            for page in (*PAGES, 'catalog'):
                route = '' if page == 'index' else page + '/'
                html = html.replace(f'../{lang}/{page}.html', f'/{lang}/{route}')
        for asset in ('manual/', 'products/', 'showcase/', 'factory/', 'favicon.ico'):
            html = html.replace('../' + asset, '/' + asset)
        if '../' in html or 'lien-he.html' in html:
            raise ValueError(f'Unconverted relative URL in {name}')
        if any(marker in html for marker in ('bag-quote', 'bq-', 'bagUnitFen', 'pricePerTon', '/quotation')):
            raise ValueError(f'Internal calculator found on public page {name}')
        dest = target / 'zh' / ('' if name == 'index' else name) / 'index.html'
        dest.parent.mkdir(exist_ok=True, parents=True)
        dest.write_text(html)
    for lang in ('en', 'vi'):
        for name in PAGES:
            page = target / lang / ('' if name == 'index' else name) / 'index.html'
            html = page.read_text()
            if LANG_SWITCH not in html and 'href="/zh/' in html:
                page.write_text(html.replace('</head>', LANG_SWITCH + '</head>', 1))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('target', type=Path)
    prepare(parser.parse_args().target)
